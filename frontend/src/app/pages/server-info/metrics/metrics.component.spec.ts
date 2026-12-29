import { CommonModule } from '@angular/common';
import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { HeadingSubheadingRowModule, KubeflowModule } from 'kubeflow';
import { ConfigService } from 'src/app/services/config.service';
import { of } from 'rxjs';

import { MetricsComponent } from './metrics.component';

describe('MetricsComponent', () => {
  let component: MetricsComponent;
  let fixture: ComponentFixture<MetricsComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [MetricsComponent],
      imports: [CommonModule, KubeflowModule, HeadingSubheadingRowModule],
      providers: [
        {
          provide: ConfigService,
          useValue: {
            grafanaEndpoints: [],
            getConfig: () => of({ grafanaEndpoints: [] }),
          },
        },
      ],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MetricsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should skip graphs when predictor has no revision', () => {
    component.status = {
      components: {
        predictor: {},
      },
    } as any;

    expect(component.configs.predictor).toEqual([]);
  });

  it('should skip graphs when status has no components', () => {
    component.status = {} as any;

    expect(component.configs.predictor).toEqual([]);
    expect(component.configs.transformer).toEqual([]);
    expect(component.configs.explainer).toEqual([]);
  });

  it('should generate graphs when predictor has a ready revision', () => {
    component.status = {
      components: {
        predictor: {
          latestReadyRevision: 'test-model-predictor-00001',
        },
      },
    } as any;

    expect(component.configs.predictor).toHaveLength(6);
  });
});
