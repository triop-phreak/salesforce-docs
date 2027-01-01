---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 748563bee6949984532faf2712c3d5ee5a1e5ad1087c24191396855396511b41
title: Enablement Components and Pages in Experience Cloud Site Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/enablement_partner_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.enablement_partner_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 166b7ee39475f721d3b5ba2075aed7f87633b749a9dbc228d9c95d2c48498eb2
description: In Experience Builder, certain site templates include an Enablement section in the Components panel and Enablement pages in the Pages menu. A site developer can use these components and pages to show Partner Enablement programs, outcomes, milestones, and exercises in your Partner Relationship Management (PRM) experience.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Enablement Components and Pages in Experience Cloud Site Templates

In Experience Builder, certain site templates include an Enablement section in the Components panel and Enablement pages in the Pages menu. A site developer can use these components and pages to show Partner Enablement programs, outcomes, milestones, and exercises in your Partner Relationship Management (PRM) experience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Partner Enablement is available in <strong>Developer</strong> Edition with a limited number of add-ons. It is also available with Sales, Service, or the Salesforce Platform in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions for an additional cost. A <a href="https://help.salesforce.com/s/articleView?id=slack.prm_support_license_template.htm&amp;language=en_US" target="_blank">supported PRM add-on license</a> is required.</td></tr></tbody></table>

## Components

These components are available in the Enablement section of the Components panel. For some components, properties are available for customizing which details are shown or how the component appears.

 
| Component | What It Shows |
| --- | --- |
| Enablement Exercise Header | The title, description, and due date of a selected exercise |
| Enablement Lesson | The content of a selected Lesson exercise |
| Enablement Link | The content of a selected Audio Recording, Document, Scheduled Event, or Other exercise |
| Enablement Milestone | The criteria and progress of a selected milestone |
| Enablement Program Header | The name, description, enrollment details, and due date of a selected program |
| Enablement Program Items | A list of the milestones and exercises, including titles, descriptions, and due dates |
| Enablement Program Outcome | The title, description, and due date of the outcome |
| Enablement Programs | A list of Enablement programs with filter options and an optional action button |
| Enablement Video | The content of a selected Video exercise |

## Filter Values in the Enablement Programs Component

In the Enablement Programs component, specify whether partner users can filter the programs they see by program status.

- To allow partner users to filter programs, turn on **Allow users to filter programs** and select the status filters you want to include, including the filter that you want selected by default.
- To allow partner users to see only programs of one status, turn off **Allow users to filter programs** and select the status to show in the component from **Default filter**.

These filters are available.

 
| Filter | What It Shows |
| --- | --- |
| All | All programs that the user can access |
| Assigned | Programs that an Enablement admin has assigned and that the user hasn’t finished |
| Available to Enroll | Programs that an Enablement admin has shared with the user for self-enrollment, but that the user hasn’t enrolled in yet |
| Completed | Programs that the user has finished |
| In Progress | Programs that an Enablement admin has assigned or that the user has enrolled in but that the user hasn’t finished |
| Self-Enrolled | Programs that the user has enrolled in but not finished |

## Pages

These pages are available in the Pages menu and provide some default surfaces for partner users to explore and take programs. Each page organizes some components into an experience that’s similar to how sales programs appear in the Guidance Center in Lightning Experience.

 
| Page | What It Shows |
| --- | --- |
| Enablement Program Detail | All the content of a selected program, including the outcome, milestones, and exercises |
| Enablement Program List | Lists of programs filtered by status |
| Enablement Program Related List | Not supported |
| Enablement Program Lesson | A selected Lesson exercise, with a side panel that shows other program items |
| Enablement Program Link | A selected Audio Recording, Document, Scheduled Event, or Other exercise, with a side panel that shows other program items |
| Enablement Program Milestone | A selected milestone, with a side panel that shows other program items |
| Enablement Program Video | A selected Video exercise, with a side panel that shows other program items |

The Enablement Program Detail, Enablement Program List, and Enablement Program Related List pages are included as standard pages for the Enablement Program object. By default, Experience Builder allows you to select a page variation for these objects. For the

- For the Enablement Program Detail page, use only the Enablement Program Detail page variation. The default Record Detail page variation isn’t supported.
- For the Enablement Program List page, use only the Enablement Program List page variation. The default Record List page variation isn’t supported.
- For the Enablement Program Related List page, no page variation is supported.

#### See Also

- [Exercise Types in Enablement Programs](https://help.salesforce.com/s/articleView?id=sales.enablement_programs_exercise_types_reference.htm&release=264.0.0&type=5 "The Program Builder palette includes several types of exercises that determine the content you provide and how users experience the content when they take the program.")
- [Find Your Way Around Experience Builder](https://help.salesforce.com/s/articleView?id=experience.community_designer_ui.htm&language=en_US)