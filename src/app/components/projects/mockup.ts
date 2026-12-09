import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MockupKind } from '../../data/portfolio.data';

/**
 * Illustrated UI preview for projects that have no public screenshot
 * (confidential enterprise work, or repos without a recorded demo).
 */
@Component({
  selector: 'app-mockup',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './mockup.scss',
  host: { '[attr.data-kind]': 'kind()', role: 'img', '[attr.aria-label]': 'label()' },
  template: `
    <div class="win">
      <div class="chrome"><i></i><i></i><i></i><span class="url"></span></div>
      <div class="body">
        @switch (kind()) {
          @case ('dashboard') {
            <aside class="side">
              <b class="logo"></b>
              @for (n of [1, 2, 3, 4, 5]; track n) { <span [class.on]="n === 1"></span> }
            </aside>
            <div class="main">
              <div class="tiles">
                @for (n of [1, 2, 3]; track n) { <div class="tile"><em></em><strong></strong></div> }
              </div>
              <div class="split">
                <div class="chart">
                  @for (h of [40, 65, 50, 80, 58, 92, 70]; track $index) { <span [style.height.%]="h"></span> }
                </div>
                <div class="donut"></div>
              </div>
              <div class="rows">
                @for (n of [1, 2, 3]; track n) { <div class="row"><i></i><span></span><em></em></div> }
              </div>
            </div>
          }
          @case ('calendar') {
            <div class="cal">
              <div class="cal-head"><strong></strong><span></span></div>
              <div class="cal-grid">
                @for (d of days; track $index) {
                  <div class="day">
                    @if (d) { <span class="ev" [class]="'ev c' + d"></span> }
                  </div>
                }
              </div>
            </div>
          }
          @case ('exam') {
            <div class="exam">
              <div class="exam-top"><span class="bar"><i></i></span><b class="timer"></b></div>
              <div class="q"><strong></strong><strong class="short"></strong></div>
              @for (n of [1, 2, 3, 4]; track n) {
                <div class="opt" [class.sel]="n === 2"><i></i><span></span></div>
              }
            </div>
          }
          @case ('shop') {
            <div class="shop">
              <div class="shop-head"><strong></strong><b class="cart"><i>3</i></b></div>
              <div class="products">
                @for (n of [1, 2, 3, 4, 5, 6]; track n) {
                  <div class="prod"><div class="pic" [class]="'pic p' + n"></div><span></span><em></em></div>
                }
              </div>
            </div>
          }
          @case ('roles') {
            <div class="roles">
              <div class="hub"><span></span></div>
              @for (r of roleNames; track r) {
                <div class="role"><i></i><small>{{ r }}</small></div>
              }
            </div>
          }
          @case ('docs') {
            <aside class="side">
              <b class="logo"></b>
              @for (n of [1, 2, 3, 4]; track n) { <span [class.on]="n === 2"></span> }
            </aside>
            <div class="main">
              <div class="docs-head"><strong></strong><b class="shield"></b></div>
              @for (d of docRows; track $index) {
                <div class="doc">
                  <i class="file" [class]="'file f' + d"></i><span></span>
                  <b class="lock"></b>
                  <em class="sig" [class.done]="d !== 2"></em>
                </div>
              }
              <div class="audit">
                @for (n of [1, 2, 3, 4, 5, 6]; track n) { <span></span> }
              </div>
            </div>
          }
          @case ('flow') {
            <div class="flow">
              <div class="steps">
                @for (s of flowSteps; track s; let last = $last) {
                  <div class="step"><i></i><small>{{ s }}</small></div>
                  @if (!last) { <span class="link"></span> }
                }
              </div>
              <div class="timer-row">
                <div class="tbox old"><small>Before</small><strong>3 days</strong></div>
                <div class="tbox new"><small>After</small><strong>30 min</strong></div>
              </div>
            </div>
          }
          @case ('people') {
            <div class="main">
              <div class="tiles">
                <div class="tile big"><em></em><strong class="num">1M+</strong></div>
                <div class="tile"><em></em><strong></strong></div>
                <div class="tile"><em></em><strong></strong></div>
              </div>
              <div class="rows">
                @for (n of [1, 2, 3, 4]; track n) {
                  <div class="row person"><i></i><span></span><b class="pill" [class]="'pill p' + n"></b></div>
                }
              </div>
            </div>
          }
        }
      </div>
    </div>
  `,
})
export class Mockup {
  kind = input.required<MockupKind>();
  label = input<string>('Illustrated preview');
  protected readonly days = [0, 1, 0, 2, 0, 0, 0, 3, 0, 1, 0, 0, 2, 0, 0, 0, 3, 0, 0, 1, 0, 2, 0, 0, 1, 0, 3, 0];
  protected readonly roleNames = ['Doctor', 'Student', 'Company', 'Admin'];
  protected readonly docRows = [1, 2, 3, 1];
  protected readonly flowSteps = ['Request', 'iScore', 'Validate', 'Approve'];
}
