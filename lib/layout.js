// Every item on the wall has two positions, in percent of the scene:
//   portrait (phones / tall windows)  and  wide (desktop).
// Top-anchored items:    [left, top, width, height]
// Bottom-anchored items: [left, bottom, width]
export const P_CLASS =
  'absolute left-(--x) top-(--y) w-(--w) h-(--h) wide:left-(--wx) wide:top-(--wy) wide:w-(--ww) wide:h-(--wh)';
export const Q_CLASS =
  'absolute left-(--x) bottom-(--b) w-(--w) wide:left-(--wx) wide:bottom-(--wb) wide:w-(--ww)';

const pct = (n) => (n == null ? undefined : `${n}%`);

export const at = ([x, y, w, h], [wx, wy, ww, wh]) => ({
  '--x': pct(x), '--y': pct(y), '--w': pct(w), '--h': pct(h),
  '--wx': pct(wx), '--wy': pct(wy), '--ww': pct(ww), '--wh': pct(wh),
});

export const atQ = ([x, b, w], [wx, wb, ww]) => ({
  '--x': pct(x), '--b': pct(b), '--w': pct(w),
  '--wx': pct(wx), '--wb': pct(wb), '--ww': pct(ww),
});
