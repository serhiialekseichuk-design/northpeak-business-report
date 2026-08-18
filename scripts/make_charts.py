import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import matplotlib.ticker as mticker
import numpy as np

# Consistent premium palette
NAVY = "#1B2A4A"
GOLD = "#B08D4F"
GREY = "#8A93A6"
LIGHT_GREY = "#E7E9EE"
TEAL = "#2F6F6B"
BG = "#FFFFFF"

plt.rcParams["font.family"] = "DejaVu Sans"
plt.rcParams["axes.edgecolor"] = "#C9CDD6"
plt.rcParams["axes.linewidth"] = 0.8

# ---------- Chart 1: Revenue & Profit growth (line/bar combo) ----------
years = ["2022", "2023", "2024", "2025", "2026"]
revenue = [5.1, 6.0, 6.9, 7.4, 8.4]
profit = [0.72, 0.95, 1.21, 1.46, 1.72]

fig, ax1 = plt.subplots(figsize=(7.2, 3.6), dpi=200)
bars = ax1.bar(years, revenue, color=NAVY, width=0.5, label="Revenue ($M)", zorder=3)
ax1.set_ylabel("Revenue ($M)", color=NAVY, fontsize=10)
ax1.tick_params(axis='y', labelcolor=NAVY, labelsize=9)
ax1.tick_params(axis='x', labelsize=9)
ax1.set_ylim(0, 10)
ax1.spines['top'].set_visible(False)
ax1.spines['right'].set_visible(False)
ax1.grid(axis='y', color=LIGHT_GREY, zorder=0)

for b, v in zip(bars, revenue):
    ax1.text(b.get_x()+b.get_width()/2, v+0.15, f"${v}M", ha='center', fontsize=8, color=NAVY, fontweight='bold')

ax2 = ax1.twinx()
ax2.plot(years, profit, color=GOLD, marker='o', linewidth=2.5, markersize=6, label="Operating Profit ($M)", zorder=4)
ax2.set_ylabel("Operating Profit ($M)", color=GOLD, fontsize=10)
ax2.tick_params(axis='y', labelcolor=GOLD, labelsize=9)
ax2.set_ylim(0, 2.2)
ax2.spines['top'].set_visible(False)

fig.legend(loc='lower center', bbox_to_anchor=(0.5, -0.02), frameon=False, fontsize=9, ncol=2)
fig.suptitle("Revenue & Operating Profit Growth (2022–2026)", fontsize=12, color=NAVY, fontweight='bold', y=1.06)
plt.tight_layout()
plt.savefig("chart_revenue_profit.png", facecolor=BG, bbox_inches='tight')
plt.close()

# ---------- Chart 2: Sales by Region (horizontal bar) ----------
regions = ["North America", "Europe", "Asia-Pacific", "Latin America", "Middle East & Africa"]
sales = [3.4, 2.6, 1.6, 0.5, 0.3]
colors = [NAVY, "#2E4373", "#5C6E9B", GREY, LIGHT_GREY]

fig, ax = plt.subplots(figsize=(7.2, 3.4), dpi=200)
y_pos = np.arange(len(regions))
bars = ax.barh(y_pos, sales, color=colors, height=0.55, zorder=3)
ax.set_yticks(y_pos)
ax.set_yticklabels(regions, fontsize=9.5)
ax.invert_yaxis()
ax.set_xlabel("Revenue ($M)", fontsize=9.5)
ax.spines['top'].set_visible(False)
ax.spines['right'].set_visible(False)
ax.spines['left'].set_visible(False)
ax.grid(axis='x', color=LIGHT_GREY, zorder=0)
for b, v in zip(bars, sales):
    ax.text(v+0.06, b.get_y()+b.get_height()/2, f"${v}M", va='center', fontsize=8.5, color=NAVY, fontweight='bold')
plt.title("Sales by Region — FY2026", fontsize=11, color=NAVY, fontweight='bold', pad=14)
plt.tight_layout()
plt.savefig("chart_sales_region.png", facecolor=BG, bbox_inches='tight')
plt.close()

# ---------- Chart 3: Customer segmentation (donut) ----------
labels = ["New Customers", "Returning Customers", "Enterprise Accounts"]
sizes = [28, 54, 18]
colors = [GOLD, NAVY, TEAL]

fig, ax = plt.subplots(figsize=(5.6, 4.0), dpi=200)
wedges, texts, autotexts = ax.pie(
    sizes, colors=colors, startangle=90, counterclock=False,
    wedgeprops=dict(width=0.42, edgecolor='white', linewidth=2),
    autopct=lambda p: f"{p:.0f}%", pctdistance=0.79,
    textprops=dict(color="white", fontsize=9.5, fontweight='bold')
)
ax.legend(wedges, labels, loc='center', bbox_to_anchor=(0.5, -0.08), ncol=1,
          frameon=False, fontsize=9.5, labelcolor=NAVY)
ax.set_title("Customer Base Composition", fontsize=11, color=NAVY, fontweight='bold', pad=10)
plt.tight_layout()
plt.savefig("chart_customer_segments.png", facecolor=BG, bbox_inches='tight')
plt.close()

print("charts done")
