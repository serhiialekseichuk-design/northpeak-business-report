import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import matplotlib.patches as patches
import numpy as np

NAVY = "#1B2A4A"
NAVY2 = "#243863"
GOLD = "#B08D4F"
LIGHT = "#3A4D7A"

# A4 proportions for a full-bleed side panel: tall narrow strip
fig, ax = plt.subplots(figsize=(3.6, 10.8), dpi=200)
ax.set_xlim(0, 1)
ax.set_ylim(0, 3)
ax.axis('off')
fig.patch.set_facecolor(NAVY)
ax.set_facecolor(NAVY)

# layered angular shapes for a modern consulting look — subtle, majority navy
poly1 = patches.Polygon([[0,1.35],[1,0.95],[1,1.12],[0,1.52]], closed=True, color=LIGHT, alpha=0.5, zorder=2)
poly2 = patches.Polygon([[0,1.58],[1,1.18],[1,1.30],[0,1.70]], closed=True, color=GOLD, alpha=0.95, zorder=3)
ax.add_patch(poly1)
ax.add_patch(poly2)

# thin gold accent lines lower section
for y_off in [0.55, 0.60, 0.65]:
    ax.plot([0,1],[y_off, y_off-0.4], color=GOLD, linewidth=0.5, alpha=0.35, zorder=4)

plt.tight_layout(pad=0)
plt.savefig("cover_panel.png", facecolor=NAVY, bbox_inches='tight', pad_inches=0)
plt.close()
print("cover done")
