---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2daf93056bc3854e5fdcfffffffd94b4a891837632f996bd86324836c3adc9a8
title: Real-Time Offer Management Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/rtom_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.rtom_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8cbf651b55fb085e5b8f03a42ae6697f97b3829f490e3188fc8f34823e796ccd
description: Marketing managers use the Real-Time Offer Management console app to manage promotions and offers from one workspace. Move between planning, creation, and analysis tasks on the Overall Summary, Planning, Definition, Analytics, and Setup tabs without switching consoles.
products:
  - Marketing
release: "264"
---
# Real-Time Offer Management Console

Marketing managers use the Real-Time Offer Management console app to manage promotions and offers from one workspace. Move between planning, creation, and analysis tasks on the Overall Summary, Planning, Definition, Analytics, and Setup tabs without switching consoles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Real-Time Offer Management. See <a href="https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_learn_availability_with_other_products.htm&amp;language=en_US" target="_blank">Global Promotions Management Availability with Other Salesforce Products</a>.</td></tr></tbody></table>

From the App Launcher, open the **Real-Time Offer Management** console app.

## Overview Tab

On the Overview tab, get oriented to the main capabilities of Real-Time Offer Management, manage pending approvals, and track your submissions.

 
| Component | What Users Can Do |
| --- | --- |
| Capabilities | Plan budgets and timelines on the Planning tab, create and manage promotions and offers on the Definition tab, analyze offer performance on the Analytics tab, and configure setup components on the Setup tab. |
| Review My Approval Work Items | Review and act on promotions and offers that others have submitted for approval. |
| My Approval Submissions | Track the status of promotions and offers that they've submitted for approval. |

## Planning Tab

On the Planning tab, marketing managers plan upcoming promotions and offers before they create them.

 
| Component | What It Does |
| --- | --- |
| Budgets | Create and manage budgets, and track the allocated amount and time period for each promotion. |
| Briefs | Create and review promotion and offer briefs that capture goals, budget, and creative direction before building a promotion or offer. |
| Promotion Calendar | View a timeline of active, upcoming, and expired promotions, and filter or group them by date range to plan around scheduling conflicts. |

## Definition Tab

On the Definition tab, create and manage the promotions and offers that execute your campaign strategy. Design targeted offers with tailored content assets and specific eligibility criteria to drive promotion engagement, send offers for approval, and manage the rewards used in their promotions.

 
| Component | What It Does |
| --- | --- |
| Create Promotion | Create a new promotion by defining core details such as its name, timeline, and priority. |
| Create Offer | Design targeted offers by defining tailored content assets and multidimensional eligibility criteria. |
| Manage Approvals | View and act on promotions and offers submitted for approval, tracking sign-off status across teams such as creative, finance, technical, and legal. |
| Manage Reward Catalog | Create and manage the catalog of rewards available to add to promotions. |
| Recent Promotions | Review the most recently created or updated promotions, along with each promotion's end date, priority, and creator. |
| Recently Viewed Offers | Browse or search the offers they've viewed most recently, and check each offer's status, audience, and channels. |
| Recent Segments | Review the customer segments used to target promotions and offers. |

## Analytics Tab

On the Analytics tab, marketing managers use the navigation panel on the left to open dashboards that track offer, promotion, and personalization performance.

 
| Component | What It Does |
| --- | --- |
| Offer Summary Dashboard | Track key offer metrics and identify offers that need attention. See Offer Analytics Dashboard for Real-Time Offer Management. |
| Promotion Performance Dashboard | Track the revenue or transactions that your promotions influence over time. See Promotion Performance Dashboard for Real-Time Offer Management. |

## Setup Tab

On the Setup tab, marketing managers configure the promotions, offers, rule libraries, engagement channels, and personalization settings used across Real-Time Offer Management.

 
| Component | What It Does |
| --- | --- |
| Configure Evaluation Method | Decide how the Rule Engine prioritizes, combines, and applies competing promotions to a customer's cart. |
| Manage Approvals and Alerts | Route offers through an approval and validation process before activation, and configure related alerts. |
| Configure Recommender | Set up a recommender that selects and delivers personalized offer treatments to customers. |
| Configure Personalization Point | Create a personalization point that maps content to a customer experience, using recommenders and targeting rules to determine which content each customer receives. |
| Configure Content Schema | Define the structure and format that a personalization point's response data must follow, to ensure consistent content delivery. |
| Rule Libraries | Create and manage the rule libraries that define the context tags used in promotion eligibility criteria. |
| Engagement Channels | Create and manage the engagement channels, such as email, SMS, push notification, and WhatsApp, used to deliver offers to customers. |
| Personalization Points | View and manage personalization points, along with each point's data space, content schema, source, status, and authentication requirements. |
| Data Graphs | View the data graphs that power recommenders and personalized offers, along with each graph's type, schedule, record count, and last refresh time. |

## Console Components for Lightning Pages

Admins can choose and add individual Real-Time Offer Management console components and arrange them to suit their users.

To add a component, edit Real-Time Offer Management Lightning home page in Lightning App Builder, and then drag the component from the Components list onto the page.

 
| Component | What it shows |
| --- | --- |
| Real Time Offer Management Setup | Shows the Set Up Promotions and Offers action tiles, followed by the Rule Libraries and Engagement Channels lists. |
| Offer Management Setup Actions Launchpad | Shows the action tiles of the set up tab of the Real-time Offer Management console. |
| Offer Management Setup Lists | Shows only the Rule Libraries and Engagement Channels lists, each with a New button and a View All link. |

## Rename Offers to Match Your Business Terminology

If your business uses a different term for offers, such as actions, rename the Offer object in Setup. Real-Time Offer Management then shows your term in tab names, field labels, and screen text. See [Rename Object, Tab, and Field Labels](https://help.salesforce.com/s/articleView?id=platform.customize_rename.htm&language=en_US).

Renaming changes only the labels that users see. It doesn't change the underlying object or API names. Offer Treatment and Offer Group are separate objects. To rename them, repeat the steps for each object, for example to rename Offer Treatment to Action Treatment.