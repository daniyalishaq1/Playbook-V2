# HELIX Blueprints Application - UI/UX Design

## Complete Application Screens

This is a professional UX/UI design for the HELIX-style Blueprints system for US multifamily Google Ads. The design implements the full specification with multiple interconnected pages.

---

## 📁 Application Structure

### **Core Application Pages**

1. **[Blueprints Home](app-blueprints.html)** - Main dashboard
   - Portfolio-level control center
   - Blueprint cards with health indicators
   - Search and filtering
   - Quick stats and actions
   - **Status**: ✅ Complete

2. **[Blueprint Detail](app-blueprint-detail.html)** - Blueprint overview
   - At-a-glance performance stats
   - Active alerts and validation
   - Modules included
   - Subscribed accounts list (84 properties)
   - Recent changes timeline
   - Performance summary
   - **Status**: ✅ Complete

3. **[Blueprint Editor](app-blueprint-editor.html)** - Core builder
   - **3-Pane Layout**: Tree + Canvas + Inspector
   - Live preview panel (bottom)
   - Campaign/ad group/ad editing
   - Tag integration
   - Validation and QA tools
   - Google Ads settings grouped
   - **Status**: ✅ Complete

4. **[Launch Queue & Review](app-launch.html)** - Staging and QA
   - Stage accounts interface
   - Launch review with issue detection
   - Generated structure preview
   - Bulk operations
   - **Status**: 🔄 Referenced (to be created)

5. **[Trials/Experiments](app-trials.html)** - A/B testing
   - Control vs treatment comparison
   - Trial setup
   - Performance metrics
   - Promote winner functionality
   - **Status**: 🔄 Referenced (to be created)

6. **[Reporting Dashboard](app-reporting.html)** - Performance analytics
   - Blueprint performance rollups
   - Drilldowns by campaign/ad group
   - Market and tier filtering
   - KPI tiles and trends
   - **Status**: 🔄 Referenced (to be created)

7. **[Snippets Library](app-snippets.html)** - Reusable components
   - Snippet catalog
   - Snippet detail view
   - Create/edit snippets
   - **Status**: 🔄 Referenced (to be created)

---

### **Documentation Pages** (Already Complete)

- **[index.html](index.html)** - Landing page and introduction
- **[architecture.html](architecture.html)** - System architecture
- **[workflow.html](workflow.html)** - End-to-end workflow
- **[building.html](building.html)** - Building Blueprints guide
- **[tags.html](tags.html)** - Tags & Data system
- **[logic.html](logic.html)** - Conditional logic
- **[filters.html](filters.html)** - Data filters
- **[governance.html](governance.html)** - Governance layer
- **[launch.html](launch.html)** - Launch documentation
- **[measurement.html](measurement.html)** - Measurement & trials

---

## 🎨 Design System

### **Stylesheet**: `css/app.css`
- Complete design system with CSS custom properties
- App shell layout (sidebar + main content)
- Component library:
  - Buttons, badges, chips
  - Forms and inputs
  - Cards and tables
  - Status indicators
  - Validation components
  - Property cards (multifamily-specific)
  - Blueprint cards
  - Module lists
  - Timeline components
  - Metrics displays
  - 3-pane editor layout
  - Preview panels

### **Color Palette**
- **Primary**: Blue (#2563EB) - Actions, links, active states
- **Secondary**: Purple (#7C3AED) - Tags, special indicators
- **Success**: Green (#10B981) - Healthy status, positive metrics
- **Warning**: Amber (#F59E0B) - Issues, alerts
- **Error**: Red (#EF4444) - Critical problems
- **Neutral**: Grayscale for text, borders, backgrounds

---

## 🧩 Key UI Components Implemented

### **Navigation**
- Left sidebar with collapsible sections
- Top bar with breadcrumbs and actions
- User menu with avatar

### **Blueprints Interface**
- Blueprint cards with:
  - Health indicators
  - Module chips (Brand, Non-Brand, Remarketing)
  - Stats (Subscribed accounts, CPA, Health)
  - Quick info (Owner policy, Occupancy)
  - Action buttons

### **Editor Components**
- **Tree Navigation**: Hierarchical campaign structure
- **Canvas**: Form-based editing with grouped settings
- **Inspector**: Validation, quick actions, tag usage
- **Preview Panel**: Generated output preview with property selector

### **Multifamily-Specific Elements**
- Property cards with occupancy indicators
- Owner policy badges
- Occupancy band filtering
- Pet-friendly conditionals
- Specials indicators

### **Validation & QA**
- Severity indicators (Error, Warning, Info)
- Inline validation
- Health scores
- Tag resolution preview
- "No Ads Generated" prevention

---

## 📊 Screen-by-Screen Features

### **1. Blueprints Home**
- Search and filter bar
- Active/draft status filtering
- Channel filtering (Google Ads)
- Property type filtering
- Health status overview
- Quick actions per Blueprint

### **2. Blueprint Detail**
- Performance KPI tiles (4-up grid)
- Active alerts with severity
- Module breakdown
- 84 subscribed accounts
- Timeline of recent changes
- Performance summary chart area
- Quick actions toolbar

### **3. Blueprint Editor**
- **Tree Panel** (left, 280px):
  - Campaigns expandable
  - Ad groups nested
  - Keywords, ads, assets
  - Rules and tags sections
  - Item counts

- **Canvas** (center, flexible):
  - Basic/Advanced toggle
  - Grouped settings:
    - Campaign settings
    - Networks
    - Locations (geo)
    - Budget & bidding
    - Tracking
    - Asset extensions
  - Tag-based inputs
  - Toggle controls

- **Inspector** (right, 320px):
  - Validation status
  - Quick actions
  - Tags used
  - Google Ads limits tracker

- **Preview Panel** (bottom, 200px):
  - Property selector dropdown
  - Generated output line by line
  - Tag resolution indicators
  - Conditional logic preview

---

## 🎯 User Flows Implemented

### **Create/Edit Blueprint Flow**
1. Start from Blueprints Home
2. Click "Create Blueprint" or "Edit Blueprint"
3. Opens Editor with 3-pane layout
4. Build structure in tree
5. Configure in canvas
6. Validate in inspector
7. Preview output for test property
8. Save changes

### **Launch Flow** (referenced)
1. From Blueprint Detail → "Stage Accounts"
2. Select properties to launch
3. Review in Launch Review screen
4. Check for errors/warnings
5. Fix issues
6. Launch to Google Ads
7. Monitor in Launch Status

### **Optimize Flow** (referenced)
1. Edit Blueprint
2. Make improvements
3. Test via Trials
4. Compare control vs treatment
5. Promote winner
6. Republish to portfolio

---

## 🔧 Technical Implementation Notes

### **Responsive Design**
- Mobile-friendly breakpoints
- Collapsible sidebar on mobile
- Adaptive grid layouts
- Touch-friendly buttons

### **Accessibility**
- Semantic HTML
- ARIA labels
- Keyboard navigation
- Focus states
- Screen reader support

### **Performance**
- CSS custom properties for theming
- Optimized selectors
- Minimal JavaScript dependencies
- Progressive enhancement

---

## 🚀 Next Steps

To complete the full application UI:

1. **Create Launch Queue page** (`app-launch.html`)
   - Kanban-style columns (Staged, In Review, Launching, Complete)
   - Drag-and-drop interface (visual only)
   - Property selection modal
   - Launch review checklist

2. **Create Trials page** (`app-trials.html`)
   - Control vs treatment comparison
   - Metrics dashboard
   - Statistical significance indicators
   - Trial management actions

3. **Create Reporting page** (`app-reporting.html`)
   - Portfolio performance overview
   - Blueprint comparison charts
   - Drilldown tables
   - Export functionality

4. **Create Snippets Library** (`app-snippets.html`)
   - Snippet gallery
   - Category filtering
   - Snippet editor modal
   - Version history

5. **Add JavaScript interactivity**
   - Tree expand/collapse
   - Tab switching
   - Modal dialogs
   - Form validation
   - Preview updates

---

## 📦 File Structure

```
Stress-Test/
├── app-blueprints.html       ← Main Blueprints dashboard
├── app-blueprint-detail.html ← Blueprint detail view
├── app-blueprint-editor.html ← 3-pane editor
├── app-launch.html           ← Launch queue (referenced)
├── app-trials.html           ← Trials dashboard (referenced)
├── app-reporting.html        ← Reporting (referenced)
├── app-snippets.html         ← Snippets library (referenced)
├── css/
│   ├── app.css              ← Complete application styles
│   └── styles.css           ← Documentation styles
├── js/
│   └── main.js              ← Shared JavaScript
├── index.html               ← Documentation landing
├── architecture.html
├── workflow.html
├── building.html
├── tags.html
├── logic.html
├── filters.html
├── governance.html
├── launch.html
└── measurement.html
```

---

## 🎨 Design Principles Applied

1. **Consistency**: Uniform spacing, typography, colors
2. **Clarity**: Clear hierarchy, readable text, obvious actions
3. **Efficiency**: Minimal clicks, batch operations, keyboard shortcuts
4. **Feedback**: Visual states, validation, progress indicators
5. **Safety**: Warnings before destructive actions, undo capability
6. **Scalability**: Handles 1 property or 500 properties gracefully

---

## 📝 Notes

- All screens use professional SaaS design patterns
- Follows modern web app conventions (Figma, Linear, Notion-style)
- Optimized for portfolio managers and media buyers
- Multifamily real estate context baked into every component
- Google Ads–specific terminology and structure throughout
- Production-ready HTML/CSS (needs JavaScript for full interactivity)

---

**Design Status**: Core screens complete (3/7 application pages)
**Documentation Status**: Complete (10 pages)
**Design System**: Complete and production-ready
**Next Priority**: Launch, Trials, and Reporting pages
