# HELIX Playbook MVP - Feature Hierarchy

**Version:** 1.0
**Last Updated:** January 2026
**Total Pages:** 7
**Design System:** Google Ads Material Design

---

## Overview

HELIX Playbook is a campaign management system for scaling Google Ads deployments across multiple properties using template-based automation and dynamic data replacement.

---

## 1. DASHBOARD (app-dashboard.html)

**Purpose:** Main landing page and navigation hub for the entire application

### 1.1 Header Navigation
- **Logo & Branding**
  - HELIX logo icon with "H" badge
  - "HELIX Playbook" wordmark
  - Gradient blue background (#1a73e8 → #4285f4)

- **User Profile**
  - User avatar with initials (JD)
  - Quick access to account settings

### 1.2 Hero Section
- **Welcome Banner**
  - Title: "Welcome to HELIX Playbook"
  - Subtitle: Build, manage, and deploy Google Ads campaigns at scale
  - Gradient blue background with white text

- **Live Statistics Cards** (4 metrics)
  - Total Templates: 38 available templates
  - Active Properties: 8 properties configured
  - Knowledge Graph Tags: 15 dynamic tags
  - Active Campaigns: 12 live campaigns
  - Each stat displayed in glass-morphism cards with blur effect

### 1.3 Quick Actions Bar
- **Primary Actions** (4 buttons)
  1. Create New Playbook → app-playbook-editor.html (Primary CTA)
  2. Browse Templates → app-playbook-templates.html
  3. Stage & Launch → app-stage-review.html
  4. Manage Properties → app-knowledge-graph.html

### 1.4 Info Banner
- **Getting Started Guide**
  - Blue info icon (SVG)
  - Title: "Getting Started with HELIX Playbook"
  - Step-by-step workflow description
  - Light blue background (#e8f0fe)

### 1.5 Feature Cards Grid (6 cards)
Each card includes:
- Colored icon (emoji)
- Feature title
- Description paragraph
- Metadata (template count, capabilities)
- Hover effect (elevation + border color change)
- Click navigation to feature page

**1.5.1 Playbook Templates Card**
- Icon: 📚 (blue background)
- Description: Browse 38 pre-built templates
- Meta: 38 Templates, 6 Categories
- Link: app-playbook-templates.html

**1.5.2 Playbook Editor Card**
- Icon: ✏️ (green background)
- Description: Build custom playbooks with visual editor
- Meta: Visual Editor, Live Preview
- Link: app-playbook-editor.html

**1.5.3 Stage & Review Card**
- Icon: 🔍 (orange background)
- Description: Validate playbooks before launch
- Meta: Auto Validation, Tag Preview
- Link: app-stage-review.html

**1.5.4 Launch Status Card**
- Icon: 🚀 (purple background)
- Description: Monitor real-time deployment
- Meta: Real-time, Timeline View
- Link: app-launch-status.html

**1.5.5 Knowledge Graph Card**
- Icon: 🗂️ (teal background)
- Description: Manage property data and tags
- Meta: 15 Tags, Bulk Edit
- Link: app-knowledge-graph.html

**1.5.6 Rules & Filters Card**
- Icon: ⚙️ (red background)
- Description: Create conditional automation logic
- Meta: 8 Active Rules, IF/THEN Logic
- Link: app-rules-filters.html

### 1.6 Recent Activity Feed
- **Activity Timeline** (5 recent items)
  - Activity icon (colored circle with emoji)
  - Activity title and description
  - Timestamp (relative time)
  - Status badge (Completed, Updated, New, Needs Review, Active)

**Sample Activities:**
1. Playbook launched successfully (2 hours ago) - Green success badge
2. Knowledge Graph updated (5 hours ago) - Blue info badge
3. New template added (1 day ago) - Blue info badge
4. Validation warning (1 day ago) - Orange warning badge
5. Rule created (2 days ago) - Green success badge

---

## 2. PLAYBOOK TEMPLATES (app-playbook-templates.html)

**Purpose:** Browse, preview, and select from 38 pre-built campaign templates

### 2.1 Header
- **Global Navigation Bar**
  - HELIX Playbook logo
  - 6 navigation links (Templates active)
  - Consistent across all pages

### 2.2 Toolbar
- **Title:** "Playbook Templates"
- **Search Box**
  - Magnifying glass icon
  - Placeholder: "Search templates..."
  - Real-time filter functionality

- **Action Buttons**
  - Import Templates (outline button)
  - Create Custom Template (primary button)

### 2.3 Statistics Banner
- **Template Counts** (3 categories)
  - Campaigns: 12 templates
  - Ad Groups: 10 templates
  - Assets: 16 templates (Keywords, Ads, Extensions)

### 2.4 Template Categories

#### 2.4.1 Campaign Templates (12 total)
**Brand Protection Campaigns (6 templates)**
- Standard Property Type
- Luxury Property Type
- Student Housing
- Senior Living
- Affordable Housing
- Lease-Up Properties

Each includes:
- Campaign name
- Property type badge
- Description (2-3 lines)
- Component count (ad groups, keywords, RSAs)
- Popularity badge (Most Popular/Recommended)
- Preview and Add buttons

**Non-Brand Core Campaigns (6 templates)**
- Standard Property (10 ad groups, full content)
- Luxury Property
- Student Housing
- Senior Living
- Affordable Housing
- Lease-Up Properties

Each includes:
- Full campaign structure preview
- Budget recommendations ($50-135/day)
- Bidding strategy (Maximize Conversions)
- Complete ad group breakdown

#### 2.4.2 Ad Group Templates (10 total)
1. Brand Exact Match
2. Generic Intent (high-volume)
3. 1 Bedroom Specific
4. 2 Bedroom Specific
5. 3 Bedroom Specific
6. Studio Apartments
7. Pet-Friendly Properties
8. Luxury Amenities
9. Neighborhood Targeting
10. Immediate Availability

Each includes:
- Keywords preview (count)
- Ad copy samples
- Extension recommendations
- Budget allocation percentage

#### 2.4.3 Asset Templates (16 total)
**Keywords (8 templates)**
- Generic apartment keywords
- Luxury-specific keywords
- Studio bedroom keywords
- 1BR keywords
- 2BR keywords
- 3BR keywords
- Pet-friendly keywords
- Campaign-level negative keywords (100+)

**Ad Copy (5 templates)**
- Brand RSAs (Standard)
- Brand RSAs (Luxury)
- Non-brand Generic RSAs
- Non-brand Luxury RSAs
- 1BR Bedroom-specific RSAs

Each RSA template includes:
- 15 headline variations
- 4 description variations
- Dynamic keyword insertion
- Merge field tags

**Extensions (3 templates)**
- Brand Extensions (Standard)
- Brand Extensions (Luxury)
- Non-Brand Extensions

Each extension set includes:
- Sitelinks (6-8)
- Callouts (8-10)
- Structured snippets
- Call extensions
- Location extensions
- Price extensions

### 2.5 Template Preview Modal
- **Modal Components**
  - Full-screen overlay (semi-transparent)
  - White modal container (max-width 800px)
  - Close button (X)

- **Preview Content**
  - Template name and type
  - Full component breakdown
  - Sample content (keywords, ads, settings)
  - Copy-paste ready format

- **Actions**
  - Add to Playbook (primary button)
  - Copy to Clipboard (secondary button)
  - Cancel (outline button)

### 2.6 Filtering & Search
- **Real-time Search**
  - Searches across template names, descriptions, tags
  - Instant results update

- **Category Filters**
  - All Templates
  - Campaigns Only
  - Ad Groups Only
  - Assets Only

---

## 3. PLAYBOOK EDITOR (app-playbook-editor.html)

**Purpose:** Build and configure custom playbooks with three-panel Google Ads-style interface

### 3.1 Three-Panel Layout

#### 3.1.1 Left Panel - Tree Navigation (280px width)
- **Campaign Hierarchy Tree**
  - Playbook name (root level)
  - Expandable/collapsible nodes
  - Campaign → Ad Group → Keywords/Ads structure

- **Navigation Items**
  1. Brand Protection Campaign
     - Brand Exact Match ad group
     - Brand Phrase Match ad group
  2. Non-Brand Core Campaign
     - Generic Intent ad group
     - 1 Bedroom ad group
     - 2 Bedroom ad group
     - Pet-Friendly ad group

- **Visual Indicators**
  - Chevron icons (expand/collapse)
  - Active item highlight (blue background)
  - Item counts in badges

- **Actions**
  - + Add Campaign button
  - Drag-and-drop reordering
  - Right-click context menu

#### 3.1.2 Center Panel - Content Editor (flexible width)
- **Toolbar**
  - Current item breadcrumb
  - Save Changes button (primary)
  - Preview button (outline)
  - Discard button (text)

- **Campaign Settings Section**
  - Campaign Name field (with merge tags)
  - Campaign Type dropdown (Search, Display, Video)
  - Budget settings
    - Daily budget input
    - Shared budget toggle
  - Bidding strategy dropdown
    - Maximize Conversions
    - Target CPA
    - Target ROAS
    - Manual CPC

- **Best Practice Banner**
  - Green checkmark icon
  - "Google Ads Best Practice" label
  - Recommendation text
  - Background: Light green (#e6f4ea)

- **Ad Group Configuration**
  - Ad group name field
  - Budget allocation slider (percentage)
  - Keyword match type selector
  - Bid adjustment fields

- **Template Integration**
  - "Add from Templates" button
  - Opens template modal
  - Drag-and-drop template insertion
  - Merge field auto-population

- **Merge Field Tags**
  - [property_name]
  - [city]
  - [neighborhood]
  - [daily_budget]
  - [price_range]
  - Visual tag highlighting in blue

#### 3.1.3 Right Panel - Inspector (320px width)
- **Playbook Information**
  - Playbook name
  - Property type badge (Standard)
  - Last modified timestamp
  - Created by user

- **Summary Statistics**
  - Total campaigns: 2
  - Total ad groups: 12
  - Total keywords: 270
  - Total ads: 38

- **Validation Status**
  - Green checkmark indicators
  - Validation items:
    - Campaign names valid
    - Keywords within limits
    - Ads meet requirements
    - Extensions configured
    - Merge tags resolved

- **Quick Actions Panel**
  - Stage for Review button
  - Export JSON button
  - Duplicate Playbook button
  - Delete Playbook button (red)

### 3.2 Template Modal (overlay)
- **Header**
  - Title: "Add Templates to Playbook"
  - Close button

- **Template Grid**
  - 3 columns of template cards
  - Each card shows:
    - Template name
    - Description
    - Component count
    - Add button

- **Categories**
  - Brand campaigns
  - Non-brand campaigns
  - Specialty ad groups

- **Footer**
  - Selected count indicator
  - Cancel button
  - Add Selected button (primary)

### 3.3 Interactive Features
- **Auto-save**
  - Saves changes every 30 seconds
  - Manual save button available
  - Save status indicator

- **Live Preview**
  - Shows campaign structure as built
  - Merge tag resolution preview
  - Character count validation

- **Keyboard Shortcuts**
  - Ctrl+S: Save
  - Ctrl+P: Preview
  - Ctrl+Z: Undo
  - Ctrl+Y: Redo

---

## 4. STAGE & REVIEW (app-stage-review.html)

**Purpose:** Validate playbooks and review tag resolution before launching to Google Ads

### 4.1 Layout Structure

#### 4.1.1 Left Sidebar - Property Selector (280px)
- **Property List**
  - Checkbox for multi-select
  - Property name
  - City/location
  - Status indicator (green dot = ready)

- **Sample Properties** (8 total)
  1. Juniper Apartments (Charlotte) ✓
  2. Riverside Commons (Charlotte) ✓
  3. Oak Terrace (Charlotte) ✓
  4. Maple Heights (Raleigh) ⚠
  5. Willow Creek (Durham) ✓
  6. Cedar Point (Greensboro) ✓
  7. Birch Gardens (Winston-Salem) ⚠
  8. Elm Place (Cary) ✓

- **Selection Actions**
  - Select All checkbox
  - Selected count badge
  - Filter by status dropdown

#### 4.1.2 Main Content Area
- **Toolbar**
  - Title: "Stage & Review"
  - Selected properties count
  - Validate All button (outline)
  - Launch to Google Ads button (primary, green)

### 4.2 Review Sections

#### 4.2.1 Playbook Configuration
- **Selected Playbook**
  - Name: "MF | Stabilized | Google Ads | Standard"
  - Property type badge
  - Version number
  - Last updated timestamp

- **Campaign Structure Preview**
  - Brand Protection Campaign
    - 2 ad groups
    - 30 keywords
    - 6 RSAs
  - Non-Brand Core Campaign
    - 10 ad groups
    - 240 keywords
    - 32 RSAs

- **Budget Summary**
  - Total daily budget range: $150-200 per property
  - Recommended: $175/day
  - Campaign budget split shown

#### 4.2.2 Knowledge Graph Tag Resolution
- **Tag Mapping Table**
  - Tag name column
  - Resolved value column
  - Status indicator column

- **Sample Tag Resolutions** (for Juniper Apartments)
  - [property_name] → "Juniper Apartments"
  - [city] → "Charlotte"
  - [neighborhood] → "South End"
  - [geo_targets] → "Charlotte, NC 28202"
  - [daily_budget] → "$200"
  - [price_range] → "$1,450 - $2,800"
  - [phone_number] → "(704) 555-0123"
  - [amenities] → "Pool, Gym, Pet-Friendly"

- **Missing/Warning Tags**
  - Yellow warning icon for incomplete data
  - Red error icon for missing required tags
  - Link to edit in Knowledge Graph

#### 4.2.3 Pre-Launch Validation
- **Validation Checklist Table**
  - Check item name
  - Status icon (✓ or ⚠)
  - Details/message

- **Validation Items** (15 checks)
  1. Campaign Names ✓
     - All names within 255 character limit

  2. Knowledge Graph ✓
     - All 15 tags resolved successfully

  3. Ad Copy ✓
     - Headlines: 15/15 within limits
     - Descriptions: 4/4 within limits

  4. Keywords ✓
     - 270 keywords validated
     - No policy violations detected

  5. Extensions ✓
     - Sitelinks configured (6)
     - Callouts configured (8)

  6. Budget Settings ✓
     - Daily budgets set for all campaigns

  7. Bidding Strategy ✓
     - Maximize Conversions enabled

  8. Geo Targeting ✓
     - Location targets configured

  9. Ad Schedule ✓
     - Always on (24/7)

  10. URL Tracking ✓
      - UTM parameters configured

  11. Conversion Tracking ✓
      - Conversion actions linked

  12. Negative Keywords ✓
      - 100+ campaign-level negatives

  13. Quality Score ⚠
      - Historical QS data unavailable (new campaigns)

  14. Policy Compliance ✓
      - No policy violations detected

  15. Google Ads API ✓
      - Connection established

#### 4.2.4 Summary Statistics Panel
- **Deployment Overview**
  - Properties selected: 3
  - Total campaigns to create: 6
  - Total ad groups to create: 36
  - Total keywords to upload: 810
  - Total ads to create: 114

- **Estimated Time**
  - Deployment time: ~5-8 minutes
  - Based on API rate limits

### 4.3 Action Buttons
- **Primary Actions**
  1. Launch to Google Ads (green button)
     - Opens confirmation modal
     - Shows deployment summary
     - Confirms property selection

  2. Save as Draft (outline button)
     - Saves configuration without launching

  3. Back to Editor (text button)
     - Returns to playbook editor

  4. Export Report (outline button)
     - Downloads PDF validation report

### 4.4 Launch Confirmation Modal
- **Modal Content**
  - Warning icon
  - Title: "Confirm Launch"
  - Summary of changes
  - Property list with checkboxes
  - Budget total

- **Actions**
  - Cancel (outline)
  - Confirm Launch (primary green)

---

## 5. LAUNCH STATUS (app-launch-status.html)

**Purpose:** Monitor real-time deployment progress and track campaign creation status

### 5.1 Status Banner (top of page)
- **Deployment Progress**
  - Animated spinner icon
  - Status title (changes dynamically)
    - "Deployment In Progress" (blue)
    - "Deployment Complete" (green)
  - Subtitle: "Launching playbook to X properties • Started Y minutes ago"

- **Progress Bar**
  - Animated width transition (0% → 100%)
  - Current progress: 65% → 100%
  - Color: Blue (#1a73e8) → Green (#1e8e3e) when complete
  - Smooth animation over 7 steps (5% increment every 500ms)

### 5.2 Summary Statistics Cards
- **Card Layout** (3 cards, horizontal)

- **Completed Card**
  - Icon: Green checkmark
  - Value: 2
  - Label: "Completed"
  - Background: Light green

- **In Progress Card**
  - Icon: Blue spinner
  - Value: 1
  - Label: "In Progress"
  - Background: Light blue

- **Failed Card**
  - Icon: Red X
  - Value: 0
  - Label: "Failed"
  - Background: Light red

### 5.3 Timeline View
- **Timeline Structure**
  - Vertical timeline with markers
  - Connecting lines between events
  - Color-coded status indicators

#### 5.3.1 Timeline Events

**Event 1: Juniper Apartments - Completed**
- Green checkmark marker
- Title: "Juniper Apartments"
- Subtitle: "Completed • 3 minutes ago"
- Details:
  - ✓ Created 2 campaigns
  - ✓ Created 12 ad groups
  - ✓ Uploaded 270 keywords
  - ✓ Uploaded 38 responsive search ads
  - ✓ Configured ad extensions
  - ✓ Set budget to $200/day
- Status badge: "Successfully Deployed" (green)

**Event 2: Riverside Commons - In Progress**
- Blue spinner marker (animated)
- Title: "Riverside Commons"
- Subtitle: "In Progress • Started 2 minutes ago"
- Details:
  - ✓ Created 2 campaigns
  - ✓ Created 12 ad groups
  - ⏳ Uploading keywords (180/240)
  - ⏹ Pending: Responsive search ads
  - ⏹ Pending: Ad extensions
- Status badge: "75% Complete" (blue)
- Progress bar showing 75%

**Event 3: Oak Terrace - Queued**
- Gray circle marker
- Title: "Oak Terrace"
- Subtitle: "Queued • Waiting for API availability"
- Details:
  - ⏹ Campaigns ready to create
  - ⏹ Estimated start: 2 minutes
- Status badge: "In Queue" (gray)

### 5.4 Details Table
- **Table Columns**
  1. Property Name
  2. Status (badge with color)
  3. Campaigns (created/total)
  4. Ad Groups (created/total)
  5. Keywords (uploaded/total)
  6. Ads (created/total)
  7. Started Time
  8. Completed Time
  9. Actions (View/Retry buttons)

- **Sample Data Rows**

  Row 1:
  - Juniper Apartments
  - ✓ Completed (green)
  - 2/2 campaigns
  - 12/12 ad groups
  - 270/270 keywords
  - 38/38 ads
  - 5 min ago
  - 3 min ago
  - "View in Google Ads" button

  Row 2:
  - Riverside Commons
  - ⏳ In Progress (blue)
  - 2/2 campaigns
  - 12/12 ad groups
  - 180/240 keywords
  - 0/32 ads
  - 2 min ago
  - --
  - "View Progress" button

  Row 3:
  - Oak Terrace
  - ⏹ Queued (gray)
  - 0/2 campaigns
  - 0/12 ad groups
  - 0/270 keywords
  - 0/38 ads
  - --
  - --
  - "Cancel" button

### 5.5 Real-time Updates
- **Auto-refresh**
  - Page refreshes every 5 seconds
  - Uses JavaScript intervals
  - Updates progress bars and status

- **WebSocket Connection** (simulated)
  - Real-time status updates
  - Push notifications for completion
  - Error alerts

### 5.6 Action Buttons (bottom)
- **Primary Actions**
  1. Back to Stage & Review (outline)
  2. Download Report (outline)
     - PDF report with deployment details
  3. Open in Google Ads (primary blue)
     - Deep link to Google Ads campaigns

### 5.7 Completion State
- **When 100% Complete**
  - Status banner turns green
  - Title: "✓ Deployment Complete"
  - Subtitle: "All 3 properties successfully launched"
  - Confetti animation (optional)
  - Success notification
  - Email sent to user

### 5.8 Error Handling
- **If Deployment Fails**
  - Red error status
  - Error message details
  - Retry button
  - Contact support link
  - Rollback option

---

## 6. KNOWLEDGE GRAPH (app-knowledge-graph.html)

**Purpose:** Manage property data and tag values that power dynamic playbook personalization

### 6.1 Toolbar
- **Title:** "Knowledge Graph"
- **Search Box**
  - Icon: Magnifying glass
  - Placeholder: "Search properties or tags..."
  - Real-time filtering

- **Action Buttons**
  1. + Add Tag (outline)
  2. Import Data (outline)
  3. Export Data (outline)
  4. Save Changes (primary blue)

### 6.2 Bulk Actions Bar (conditional)
- **Visibility:** Shows when properties are selected
- **Background:** Blue (#1a73e8)
- **Color:** White text
- **Content:**
  - Selected count: "X properties selected"
  - Action buttons:
    - Bulk Edit
    - Validate
    - Export Selected
    - Clear Selection

### 6.3 Info Banner
- **Title:** "Knowledge Graph Tag System"
- **Icon:** Blue info circle
- **Content:** Explanation of how tags work
- **Background:** Light blue (#e8f0fe)
- **Text:** Tags like [property_name], [city], and [daily_budget] are automatically replaced when launching playbooks. Click any cell to edit values. All changes are validated before saving.

### 6.4 Statistics Bar
- **4 Stat Cards (horizontal layout)**

  1. Total Properties: 8
  2. Active Tags: 15
  3. Validated: 6
  4. Needs Review: 2

- Each displays:
  - Label (uppercase, gray)
  - Large value (Google Sans font)

### 6.5 Data Table

#### 6.5.1 Table Structure
- **Fixed header** (sticky on scroll)
- **Columns** (12 total):
  1. Checkbox (select)
  2. Property Name
  3. City
  4. Neighborhood
  5. Daily Budget
  6. Price Range
  7. Property Type
  8. Phone Number
  9. Geo Targets
  10. Top Amenities
  11. Status
  12. Actions

#### 6.5.2 Table Data (8 properties)

**Property 1: Juniper Apartments**
- City: Charlotte
- Neighborhood: South End
- Daily Budget: $200
- Price Range: $1,450 - $2,800
- Property Type: Standard
- Phone: (704) 555-0123
- Geo Targets: Charlotte, NC 28202
- Amenities: Pool, Gym, Pet-Friendly
- Status: Validated (green badge)

**Property 2: Riverside Commons**
- City: Charlotte
- Neighborhood: NoDa
- Daily Budget: $175
- Price Range: $1,250 - $2,400
- Property Type: Standard
- Phone: (704) 555-0124
- Geo Targets: Charlotte, NC 28205
- Amenities: Pool, Parking, Storage
- Status: Validated (green badge)

**Property 3: Oak Terrace**
- City: Charlotte
- Neighborhood: Dilworth
- Daily Budget: $150
- Price Range: $1,350 - $2,200
- Property Type: Standard
- Phone: (704) 555-0125
- Geo Targets: Charlotte, NC 28203
- Amenities: Gym, Patio, Grill Area
- Status: Validated (green badge)

**Property 4: Maple Heights**
- City: Raleigh
- Neighborhood: Downtown
- Daily Budget: $225
- Price Range: $1,600 - $3,100
- Property Type: Standard
- Phone: (919) 555-0126
- Geo Targets: Raleigh, NC 27601
- Amenities: Pool, Gym, Parking
- Status: Incomplete (orange badge)

**Property 5: Willow Creek**
- City: Durham
- Neighborhood: Southpoint
- Daily Budget: $180
- Price Range: $1,400 - $2,650
- Property Type: Standard
- Phone: (919) 555-0127
- Geo Targets: Durham, NC 27713
- Amenities: Pet-Friendly, Pool, Clubhouse
- Status: Validated (green badge)

**Property 6: Cedar Point**
- City: Greensboro
- Neighborhood: Downtown
- Daily Budget: $160
- Price Range: $1,300 - $2,500
- Property Type: Standard
- Phone: (336) 555-0128
- Geo Targets: Greensboro, NC 27401
- Amenities: Gym, Parking, Business Center
- Status: Validated (green badge)

**Property 7: Birch Gardens**
- City: Winston-Salem
- Neighborhood: Ardmore
- Daily Budget: $140
- Price Range: $1,200 - $2,300
- Property Type: Standard
- Phone: (336) 555-0129
- Geo Targets: Winston-Salem, NC 27103
- Amenities: Pool, Laundry, Storage
- Status: Missing Data (red badge)

**Property 8: Elm Place**
- City: Cary
- Neighborhood: Preston
- Daily Budget: $190
- Price Range: $1,500 - $2,900
- Property Type: Standard
- Phone: (919) 555-0130
- Geo Targets: Cary, NC 27519
- Amenities: Pool, Gym, Pet Park
- Status: Validated (green badge)

#### 6.5.3 Editable Cells
- **Inline Editing**
  - Click any cell to edit
  - Cell highlights with blue border
  - Input field appears in place
  - Press Enter to save
  - Press Escape to cancel

- **Visual Feedback**
  - Hover: Light gray background
  - Editing: Blue border, white background
  - Saved: Brief green flash
  - Error: Red border with shake animation

#### 6.5.4 Row Actions
- **Edit Button** (per row)
  - Opens detailed edit modal
  - Shows all tags for that property
  - Advanced validation options

### 6.6 Add Tag Modal

#### 6.6.1 Modal Fields
1. **Tag Name**
   - Input: Text
   - Placeholder: "e.g., property_name"
   - Help text: "Use lowercase with underscores. Will be wrapped in [ ] automatically."
   - Validation: Required, alphanumeric + underscore only

2. **Display Name**
   - Input: Text
   - Placeholder: "e.g., Property Name"
   - Help text: "Human-readable label"
   - Validation: Required

3. **Data Type**
   - Dropdown with options:
     - Text
     - Number
     - Currency
     - Phone Number
     - URL
     - Email
   - Default: Text

4. **Required**
   - Dropdown:
     - Yes - Must be filled for all properties
     - No - Optional field
   - Default: Yes

5. **Default Value**
   - Input: Text
   - Placeholder: "Leave blank for no default"
   - Optional field

#### 6.6.2 Modal Actions
- Cancel (outline button)
- Create Tag (primary blue button)

### 6.7 Bulk Edit Modal

#### 6.7.1 Modal Fields
1. **Field to Update**
   - Dropdown showing all available tags:
     - City
     - Neighborhood
     - Daily Budget
     - Price Range
     - Property Type
     - Phone Number
     - Geo Targets
     - Top Amenities

2. **New Value**
   - Text input
   - Help text: "This value will be applied to all selected properties."

3. **Selected Properties**
   - Tag chips showing selected property names
   - Example: "Juniper Apartments", "Riverside Commons", "Oak Terrace"

#### 6.7.2 Modal Actions
- Cancel (outline)
- Apply Changes (primary blue)

### 6.8 Import/Export Features

#### 6.8.1 Import Data
- **File Types Supported**
  - CSV
  - Excel (.xlsx)
  - JSON

- **Import Process**
  1. Click Import Data button
  2. File picker dialog opens
  3. Select file
  4. Mapping wizard shows
  5. Map CSV columns to tags
  6. Preview changes
  7. Confirm import
  8. Validation runs
  9. Import completes

#### 6.8.2 Export Data
- **Export Formats**
  - CSV
  - Excel (.xlsx)
  - JSON

- **Export Options**
  - All properties
  - Selected properties only
  - All tags or selected tags
  - Include validation status

- **Export Process**
  1. Click Export Data button
  2. Choose format
  3. Select options
  4. File downloads automatically

### 6.9 Tag System (15 predefined tags)

**Core Tags:**
1. [property_name] - Property name
2. [city] - City location
3. [neighborhood] - Neighborhood/district
4. [geo_targets] - Google Ads geo targeting

**Financial Tags:**
5. [daily_budget] - Daily ad budget
6. [price_range] - Rent price range
7. [specials] - Current promotions

**Contact Tags:**
8. [phone_number] - Property phone
9. [email] - Property email
10. [website_url] - Property website

**Property Details:**
11. [property_type] - Standard/Luxury/etc.
12. [amenities] - Top 3-5 amenities
13. [bedroom_types] - Available bed types
14. [pet_policy] - Pet-friendly status
15. [availability] - Move-in date

### 6.10 Validation Rules
- **Required Tags**
  - property_name, city, geo_targets, daily_budget must have values

- **Format Validation**
  - Phone: (XXX) XXX-XXXX format
  - Budget: Must be numeric, > 0
  - Email: Valid email format
  - URL: Valid URL format

- **Status Indicators**
  - Validated: All required tags filled, formats correct
  - Incomplete: Some optional tags missing
  - Missing Data: Required tags missing or invalid format

---

## 7. RULES & FILTERS (app-rules-filters.html)

**Purpose:** Create conditional logic to automate playbook customization based on property data

### 7.1 Layout Structure

#### 7.1.1 Left Sidebar - Rule Library (280px)
- **Sidebar Header**
  - Title: "Rule Library"
  - Subtitle: "8 active rules"

- **Rule Categories** (4 categories)

**Budget Rules (2 rules)**
1. Budget by Property Tier
   - Description: Adjust budgets based on property class
   - Status: Active (green dot)
   - Badge: Active

2. Seasonal Budget Boost
   - Description: Increase budget during peak season
   - Status: Active (green dot)
   - Badge: Active

**Ad Copy Rules (2 rules)**
3. Amenity-Based Headlines
   - Description: Add headlines for premium amenities
   - Status: Active (green dot)
   - Badge: Active

4. Promotional Callouts
   - Description: Add specials to ad extensions
   - Status: Inactive (gray dot)
   - Badge: Inactive

**Keyword Rules (2 rules)**
5. Competitor Exclusions
   - Description: Block competitor property names
   - Status: Active (green dot)
   - Badge: Active

6. Radius Targeting
   - Description: Add nearby city keywords
   - Status: Active (green dot)
   - Badge: Active

**Geo Rules (2 rules)**
7. Metro Area Targeting
   - Description: Expand to metro region
   - Status: Active (green dot)
   - Badge: Active

8. Exclude Distant Zips
   - Description: Remove locations 15+ miles away
   - Status: Active (green dot)
   - Badge: Active

- **Rule Item Design**
  - Hover background: Light gray
  - Active state: Blue background + blue border
  - Click to load in editor

- **Sidebar Footer**
  - "+ Create New Rule" button (full width, primary)

#### 7.1.2 Main Content Area

### 7.2 Toolbar
- **Left Section**
  - Rule title (editable)
  - Active/Inactive toggle switch
    - Blue when active
    - Gray when inactive
  - Status text label

- **Right Section**
  - Duplicate button (outline)
  - Delete Rule button (red)
  - Save Changes button (primary blue)

### 7.3 Info Banner
- **Title:** "How Rules Work"
- **Icon:** Blue info circle
- **Content:** Rules apply conditional logic to customize playbooks based on property data. When conditions match, the specified actions are automatically applied during launch. Rules execute in order from top to bottom.
- **Background:** Light blue (#e8f0fe)

### 7.4 Rule Editor Sections

#### 7.4.1 Basic Information Section
**Fields:**
1. **Rule Name**
   - Input: Text
   - Example: "Budget by Property Tier"
   - Required

2. **Description**
   - Input: Text
   - Example: "Automatically adjust daily budgets based on property classification"
   - Optional but recommended

3. **Apply To**
   - Dropdown options:
     - All Properties
     - Selected Properties Only
     - Properties Matching Tag Values
   - Help text: "Choose which properties this rule applies to"

#### 7.4.2 Conditions Section
- **Section Title:** "Conditions"
- **Help Text:** "Rule actions will execute when ALL conditions below are met"

**Condition Groups** (multiple allowed)

**Condition Group 1:**
- Header: "Condition 1"
- Remove link (red text)
- Three-column layout:

  Column 1 - Tag/Field Selector:
  - Dropdown with options:
    - Property Type
    - City
    - Daily Budget
    - Price Range
    - Amenities
    - Neighborhood
    - Any other Knowledge Graph tag

  Column 2 - Operator Selector:
  - Dropdown with options:
    - equals
    - not equals
    - contains
    - does not contain
    - greater than
    - less than
    - greater than or equal to
    - less than or equal to
    - is empty
    - is not empty

  Column 3 - Value Input:
  - Text input
  - Placeholder: "Value"
  - Example: "Standard"

**Condition Group 2:**
- Same structure as Condition 1
- Example values:
  - Tag: Daily Budget
  - Operator: greater than
  - Value: 100

**Logic:**
- All conditions connected with AND logic
- All must be true for rule to execute

**Actions:**
- "+ Add Condition" button (outline)
- Remove button per condition (red text)

#### 7.4.3 Actions Section
- **Section Title:** "Actions"
- **Help Text:** "When conditions are met, perform these actions"

**Action Cards** (multiple allowed)

**Action Card 1: Modify Daily Budget**
- Header:
  - Title: "Modify Daily Budget"
  - Type badge: "BUDGET" (blue)
- Body fields:
  1. Operation dropdown:
     - Set to fixed amount
     - Increase by percentage
     - Decrease by percentage
     - Multiply by factor

  2. Value input:
     - Text field
     - Example: "150"
     - Placeholder: "Enter amount"

**Action Card 2: Add Callout Extension**
- Header:
  - Title: "Add Callout Extension"
  - Type badge: "AD COPY" (blue)
- Body fields:
  1. Callout Text input:
     - Text field
     - Example: "Standard Luxury Finishes"
     - Placeholder: "Enter callout"

**Available Action Types:**
- Modify Budget
- Add Keywords
- Remove Keywords
- Modify Ad Copy
- Add Extensions
- Remove Extensions
- Adjust Targeting
- Change Bidding Strategy
- Set Campaign Status
- Custom Script

**Actions:**
- "+ Add Action" button (outline)
- Drag handles for reordering
- Delete button per action

**Best Practices Panel:**
- Green background (#e6f4ea)
- Checkmark icon
- Title: "Best Practices"
- Bullet list:
  - Keep conditions simple and specific to avoid unintended matches
  - Test rules on a small property set before applying to all properties
  - Order rules from most specific to most general
  - Document complex rules with clear descriptions

#### 7.4.4 Execution Settings Section
**Fields:**

1. **Execution Priority**
   - Dropdown:
     - 1 - Highest (runs first)
     - 2-4 - High
     - 5 - Normal (default)
     - 6-9 - Low
     - 10 - Lowest (runs last)
   - Help text: "Rules with higher priority execute first. Use this to control the order of rule execution."

2. **On Conflict**
   - Dropdown:
     - Override previous rule actions
     - Skip this rule if conflict detected (default)
     - Merge with previous actions
   - Help text: "How to handle conflicts when multiple rules modify the same field"

3. **Validation**
   - Dropdown:
     - Strict - Fail if any error occurs (default)
     - Warning - Log errors but continue
     - Skip - Ignore errors silently
   - Help text: "Validation level for rule execution"

### 7.5 Rule Execution Logic

#### 7.5.1 Execution Flow
1. Rules load in priority order (1-10)
2. For each property:
   - Evaluate conditions
   - If all conditions TRUE:
     - Execute actions in order
     - Check for conflicts
     - Apply conflict resolution
   - If any condition FALSE:
     - Skip rule entirely
3. Continue to next rule
4. Final validation
5. Apply to playbook

#### 7.5.2 Conflict Resolution
- **Override Mode**
  - New value replaces old value
  - Previous rule's changes discarded

- **Skip Mode**
  - Rule skipped if field already modified
  - Previous value preserved

- **Merge Mode**
  - Attempts to combine values
  - Example: Merge keyword lists
  - Example: Append callout text

#### 7.5.3 Validation Modes
- **Strict**
  - Any error stops execution
  - Rollback all changes
  - Show error to user

- **Warning**
  - Log error but continue
  - Apply other actions
  - Show warning summary

- **Skip**
  - Silently ignore errors
  - Continue with valid actions
  - No user notification

### 7.6 Sample Rules (8 pre-configured)

**Rule 1: Budget by Property Tier**
- Conditions:
  - Property Type = "Standard"
  - Daily Budget > 100
- Actions:
  - Set budget to $150
  - Add callout "Standard Luxury Finishes"

**Rule 2: Seasonal Budget Boost**
- Conditions:
  - Current Month in [May, June, July, August]
- Actions:
  - Increase budget by 20%
  - Add callout "Summer Leasing Specials"

**Rule 3: Amenity-Based Headlines**
- Conditions:
  - Amenities contains "Pool"
- Actions:
  - Add headline "Resort-Style Pool"
  - Add sitelink "Pool & Amenities"

**Rule 4: Promotional Callouts**
- Conditions:
  - Specials tag is not empty
- Actions:
  - Add callout from [specials] tag
  - Increase budget by 10%

**Rule 5: Competitor Exclusions**
- Conditions:
  - Campaign Type = "Non-Brand"
- Actions:
  - Add negative keywords from competitor list
  - Exclude competitor property names

**Rule 6: Radius Targeting**
- Conditions:
  - City = "Charlotte"
- Actions:
  - Add keywords for nearby cities
  - Expand geo radius to 15 miles

**Rule 7: Metro Area Targeting**
- Conditions:
  - Property Type = "Luxury"
- Actions:
  - Expand geo targets to full metro area
  - Add premium neighborhood keywords

**Rule 8: Exclude Distant Zips**
- Conditions:
  - Campaign Type = "Brand"
- Actions:
  - Remove zip codes 15+ miles away
  - Tight radius targeting only

### 7.7 Interactive Features

#### 7.7.1 Rule Testing
- **Test Mode**
  - Select properties to test against
  - Run rule simulation
  - Show which properties match
  - Preview actions that would execute
  - No actual changes made

#### 7.7.2 Rule History
- **Version Control**
  - Track all rule edits
  - Show who made changes
  - When changes were made
  - Ability to revert to previous version

#### 7.7.3 Rule Templates
- **Pre-built Templates**
  - Common rule patterns
  - Industry best practices
  - Copy and customize
  - Save custom rules as templates

---

## 8. DESIGN SYSTEM

### 8.1 Color Palette

#### Primary Colors
- **Primary Blue:** #1a73e8
- **Primary Blue Hover:** #1765cc
- **Primary Blue Light:** #4285f4

#### Neutral Colors
- **Text Primary:** #202124
- **Text Secondary:** #5f6368
- **Border:** #dadce0
- **Border Light:** #f1f3f4
- **Background:** #f8f9fa
- **White:** #ffffff

#### Status Colors
- **Success Green:** #1e8e3e
- **Success Light:** #e6f4ea
- **Warning Orange:** #ea8600
- **Warning Light:** #fef7e0
- **Error Red:** #c5221f
- **Error Light:** #fce8e6
- **Info Blue:** #1a73e8
- **Info Light:** #e8f0fe

#### Accent Colors
- **Purple:** #9334e6
- **Purple Light:** #f3e8fd
- **Teal:** #00897b
- **Teal Light:** #e0f2f1

### 8.2 Typography

#### Font Families
- **Headings:** 'Google Sans', sans-serif
- **Body:** 'Roboto', sans-serif
- **Monospace:** 'Roboto Mono', monospace

#### Font Sizes
- **Hero Title:** 32px
- **Page Title:** 24px
- **Section Title:** 20px
- **Card Title:** 18px
- **Subsection:** 16px
- **Body:** 14px
- **Small:** 13px
- **Tiny:** 12px
- **Label:** 11px (uppercase)

#### Font Weights
- **Regular:** 400
- **Medium:** 500
- **Semibold:** 600
- **Bold:** 700

### 8.3 Spacing System
- **4px increments**
- Common values: 4, 8, 12, 16, 20, 24, 32, 48, 64

### 8.4 Component Library

#### Buttons
- **Primary:** Blue background, white text
- **Outline:** White background, blue text, gray border
- **Text:** Transparent background, blue text
- **Delete:** Red background, white text

**Sizes:**
- Small: 6px 12px padding
- Medium: 8px 16px padding
- Large: 10px 20px padding

**States:**
- Default
- Hover (darker background)
- Active (pressed)
- Disabled (gray, 50% opacity)
- Loading (spinner)

#### Cards
- **Elevation:** 0 1px 3px rgba(0,0,0,0.1)
- **Border Radius:** 8px
- **Border:** 1px solid #dadce0
- **Padding:** 24px
- **Hover:** Elevation increases, border color changes

#### Badges
- **Border Radius:** 12px
- **Padding:** 4px 12px
- **Font Size:** 11-12px
- **Font Weight:** 500

**Types:**
- Success (green)
- Warning (orange)
- Error (red)
- Info (blue)
- Neutral (gray)

#### Modals
- **Overlay:** rgba(0, 0, 0, 0.4)
- **Container:** White, rounded 8px
- **Max Width:** 600px
- **Shadow:** 0 8px 24px rgba(0,0,0,0.2)

**Sections:**
- Header (title, close button)
- Body (content, scrollable)
- Footer (actions)

#### Form Elements
- **Input Height:** 40px
- **Border:** 1px solid #dadce0
- **Border Radius:** 4px
- **Focus State:** Blue border, blue shadow
- **Placeholder Color:** #9aa0a6

#### Tables
- **Header Background:** #f8f9fa
- **Border:** 1px solid #dadce0
- **Row Border:** 1px solid #f1f3f4
- **Row Hover:** #f8f9fa background
- **Cell Padding:** 12px 16px

### 8.5 Icons
- **Source:** SVG inline
- **Size:** 20x20px (standard), 24x24px (large)
- **Color:** Inherits from parent
- **Stroke Width:** 2px

### 8.6 Animations
- **Transition Duration:** 0.2s
- **Easing:** ease-in-out
- **Hover Scale:** 1.02
- **Pressed Scale:** 0.98

---

## 9. TECHNICAL SPECIFICATIONS

### 9.1 File Structure
```
/
├── index.html (updated entry point)
├── app-dashboard.html
├── app-playbook-templates.html
├── app-playbook-editor.html
├── app-stage-review.html
├── app-launch-status.html
├── app-knowledge-graph.html
├── app-rules-filters.html
└── HELIX-PLAYBOOK-FEATURES.md (this file)
```

### 9.2 Dependencies
- **Fonts:** Google Fonts (Roboto, Google Sans)
- **JavaScript:** Vanilla JavaScript (no frameworks)
- **CSS:** Inline styles in each HTML file
- **Icons:** Inline SVG

### 9.3 Browser Support
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### 9.4 Responsive Design
- **Desktop:** 1200px+ (primary target)
- **Tablet:** 768px - 1199px
- **Mobile:** < 768px (not fully optimized in MVP)

### 9.5 Performance
- **Page Load:** < 2 seconds
- **Interaction Response:** < 100ms
- **Animation Frame Rate:** 60fps
- **Bundle Size:** ~50-80KB per page

---

## 10. DATA MODEL

### 10.1 Playbook Object
```javascript
{
  id: "uuid",
  name: "MF | Stabilized | Google Ads | Standard",
  propertyType: "Standard",
  version: "1.0",
  createdBy: "user_id",
  createdAt: "timestamp",
  updatedAt: "timestamp",
  campaigns: [
    {
      id: "uuid",
      name: "Brand Protection Campaign",
      type: "Search",
      budget: { daily: 100, shared: false },
      biddingStrategy: "Maximize Conversions",
      adGroups: [
        {
          id: "uuid",
          name: "Brand Exact Match",
          budgetAllocation: 0.6,
          keywords: [...],
          ads: [...],
          extensions: [...]
        }
      ]
    }
  ]
}
```

### 10.2 Property Object
```javascript
{
  id: "uuid",
  name: "Juniper Apartments",
  tags: {
    property_name: "Juniper Apartments",
    city: "Charlotte",
    neighborhood: "South End",
    geo_targets: "Charlotte, NC 28202",
    daily_budget: 200,
    price_range: "$1,450 - $2,800",
    property_type: "Standard",
    phone_number: "(704) 555-0123",
    amenities: "Pool, Gym, Pet-Friendly"
  },
  validationStatus: "validated",
  createdAt: "timestamp",
  updatedAt: "timestamp"
}
```

### 10.3 Rule Object
```javascript
{
  id: "uuid",
  name: "Budget by Property Tier",
  description: "Adjust budgets based on property class",
  active: true,
  priority: 5,
  applyTo: "all",
  conditions: [
    {
      tag: "property_type",
      operator: "equals",
      value: "Standard"
    }
  ],
  actions: [
    {
      type: "set_budget",
      value: 150
    }
  ],
  onConflict: "skip",
  validation: "strict",
  createdAt: "timestamp",
  updatedAt: "timestamp"
}
```

### 10.4 Template Object
```javascript
{
  id: "uuid",
  name: "Brand Protection Campaign - Standard",
  category: "campaign",
  propertyType: "Standard",
  description: "Complete brand search campaign...",
  popularity: "most_popular",
  components: {
    adGroups: 2,
    keywords: 30,
    ads: 6
  },
  content: {
    campaigns: [...],
    adGroups: [...],
    keywords: [...],
    ads: [...],
    extensions: [...]
  },
  createdAt: "timestamp"
}
```

---

## 11. USER WORKFLOWS

### 11.1 Create New Playbook Workflow
1. User clicks "Create New Playbook" on Dashboard
2. Lands on Playbook Editor
3. Enters playbook name
4. Selects property type (Standard)
5. Clicks "Add from Templates"
6. Selects templates from modal
7. Templates populate in tree navigation
8. User customizes settings
9. Adds merge field tags
10. Clicks "Save Changes"
11. Playbook saved, ready for staging

### 11.2 Launch Playbook Workflow
1. User navigates to Stage & Review
2. Selects properties from left sidebar (checkboxes)
3. Reviews tag resolution table
4. Checks validation checklist (all green)
5. Reviews summary statistics
6. Clicks "Launch to Google Ads"
7. Confirmation modal appears
8. User confirms launch
9. Redirects to Launch Status page
10. Progress bar animates 0% → 100%
11. Timeline shows real-time updates
12. Completion notification appears
13. User clicks "Open in Google Ads"

### 11.3 Manage Property Data Workflow
1. User navigates to Knowledge Graph
2. Views property data table
3. Clicks cell to edit value
4. Input field appears
5. User types new value
6. Presses Enter to save
7. Cell updates with green flash
8. Status badge updates if needed
9. User clicks "Save Changes"
10. Success notification appears

### 11.4 Create Rule Workflow
1. User navigates to Rules & Filters
2. Clicks "Create New Rule" in sidebar
3. Enters rule name and description
4. Selects "Apply To" scope
5. Clicks "+ Add Condition"
6. Selects tag, operator, value
7. Adds multiple conditions as needed
8. Clicks "+ Add Action"
9. Selects action type
10. Configures action parameters
11. Sets execution priority
12. Toggles rule to Active
13. Clicks "Save Changes"
14. Rule added to sidebar library

---

## 12. FUTURE ENHANCEMENTS

### 12.1 Phase 2 Features
- User authentication and login
- Multi-user collaboration
- Role-based permissions
- Audit logging
- API integrations
- Webhook notifications

### 12.2 Advanced Features
- A/B testing framework
- Performance analytics dashboard
- Budget optimization AI
- Automated bid management
- Competitor monitoring
- Seasonal campaign templates

### 12.3 Additional Property Types
- Luxury properties
- Student housing
- Senior living
- Affordable housing
- Lease-up properties

---

## 13. GLOSSARY

**Playbook:** A reusable campaign template that defines Google Ads structure and adapts per property using dynamic data

**Template:** Pre-built campaign components (campaigns, ad groups, keywords, ads, extensions)

**Knowledge Graph:** Central data management system storing property-specific tag values

**Tag:** Dynamic merge field (e.g., [property_name]) that gets replaced with property data

**Rule:** Conditional logic that automates playbook customization based on property attributes

**Stage & Review:** Pre-launch validation process to verify campaigns before deployment

**Launch Status:** Real-time monitoring dashboard for tracking deployment progress

**Property:** Individual advertiser/location with unique data and Google Ads account

**Merge Field:** Another term for tag; dynamic placeholder for property data

**Validation:** Automated checks ensuring campaigns meet Google Ads requirements

---

**End of Feature Documentation**
