---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0df34b5c2962907b59b3adb1214ae34c75c02b3ce9585a9779c02ea48414e95d
title: Set Up Account Management Features
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_account_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_account_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f62fb8831d3a75b088cf40583ed169e6654f5544e39b5035f7a15a50d736662f
description: Manage your relationships with healthcare organizations (HCOs) and healthcare professionals (HCPs). Gain a comprehensive view of HCPs and HCOs, including their contact and social network details, specialties, affiliations, business licenses, ratings, as well as territory and product, and team-specific details.
products:
  - Life Sciences
release: "264"
---
# Set Up Account Management Features

Manage your relationships with healthcare organizations (HCOs) and healthcare professionals (HCPs). Gain a comprehensive view of HCPs and HCOs, including their contact and social network details, specialties, affiliations, business licenses, ratings, as well as territory and product, and team-specific details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

Configure the Dashboard tab on the Account record page to give your field reps a centralized view of territory-specific account data and account summary. Use these components to surface the most relevant information for your users.

- Account Territory Fields: Shows details of the Provider Account Territory Info record along with the associated visit details to help users track recent interactions.
- Account Summary: Provides a summary of the account for a specific territory.
- Account Dashboard View: Shows an overview of specialties and addresses, including a map view for visual reference.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note The Account Dashboard View component is not customizable.

To ensure data integrity, Life Sciences for Customer Engagement considers an account a valid healthcare provider only when:

- The account has at least one associated healthcare provider marked as the primary provider. In the Healthcare Provider object, the IsPrimaryProvider field = true. To learn more about healthcare provider records, see [Set Up Healthcare Providers](https://help.salesforce.com/s/articleView?id=ind.lsc_provider_setup.htm&release=264.0.0&type=5 "Set up records for healthcare providers such as the practitioners (people) who take care of patients and the facilities (organizations) where patients are cared for. Practitioners include doctors, nurses, physical therapists, and other clinical staff. Facilities include hospitals, clinics, labs, and other organizations.").
- The account is active, ensuring it’s currently valid and eligible for use within the system. In the Account object, the IsActive field = true.

- **[Account Address](https://help.salesforce.com/s/articleView?id=ind.lsc_account_address.htm&release=264.0.0&type=5)**  
    Account Address helps manage addresses for diverse accounts like healthcare professionals (HCPs) and organizations (HCOs). Accurate address tracking and grouping are important for effective engagement, compliance, logistics, and data integrity. Accounts often have multiple addresses for different purposes (for example billing, shipping). Sales reps use this to tailor outreach, ensuring targeted deliveries and optimized efficiency.
- **[Account Merge](https://help.salesforce.com/s/articleView?id=ind.lsc_account_merge.htm&release=264.0.0&type=5)**  
    Merge duplicate accounts to create a single, accurate view of customer data. This brings consistency, and improves business decisions and customer satisfaction.
- **[Account Search](https://help.salesforce.com/s/articleView?id=ind.lsc_account_search_set_account_search.htm&release=264.0.0&type=5)**  
    Customize how users find and manage accounts by configuring various settings in the Admin Console. You can define search criteria and results and adjust the appearance and behavior of search options. You can manage this setup at both the org and profile levels, and further refine it by record type.
- **[Account Summarization](https://help.salesforce.com/s/articleView?id=ind.lsc_account_summarization.htm&release=264.0.0&type=5)**  
    Prepare for more efficient and smoother customer interactions with the highly customizable Account Summarization solution. Help users save the time that’s lost while switching between tabs to find the latest and most relevant information about an account before any customer interaction. Provide contextual information about provider accounts in a territory, including key account details and updates made to the account and the account’s related records since the user’s last interaction with the account. Help users access account summaries on the web and on mobile devices, even when the user is offline.
- **[Agentforce for Account Summarization](https://help.salesforce.com/s/articleView?id=ind.lsc_account_summarization_agentforce.htm&release=264.0.0&type=5)**  
    Optimize visit-planning measures and improve provider engagement by leveraging the power of AI-generated summarization. Get real-time, data-driven insights and contextual information about an account's latest updates, historical interactions, and related records, tailored for the current user's assigned territory. Use natural language utterances to interact with persona-based agents in the intuitive and conversational Agent window to easily get account summaries on the go, on the web and on the iPad.
- **[Create an Account Team](https://help.salesforce.com/s/articleView?id=ind.lsc_account_management_customize_account_teams.htm&release=264.0.0&type=5)**  
    Let team members view details of all the collaborators of an account across different territories. Choose which fields to display to the account team.
- **[Activity Timeline](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_timeline.htm&release=264.0.0&type=5)**  
    The Activity Timeline in Life Sciences Cloud gives you a 360-degree view of all activities for an account. It helps sales representatives, Key Account Managers (KAM), and Medical Science Liaisons (MSLs) visualize past and upcoming interactions with healthcare providers (HCPs) and healthcare organizations (HCOs). Activity Timeline helps you work more effectively by consolidating relevant account activities in one place, enabling better collaboration, informed decision-making, and smarter preengagement planning.
- **[Affiliations](https://help.salesforce.com/s/articleView?id=ind.lsc_affiliations.htm&release=264.0.0&type=5)**  
    Use Affiliations to understand and map the connections between Healthcare Professionals (HCPs) and Healthcare Organizations (HCOs). Mapping these relationships in the healthcare ecosystem provides insights that help you target your engagement and improve outcomes.
- **[Bulk Update for Account-Related Records from Related Lists](https://help.salesforce.com/s/articleView?id=ind.lsc_bulk_update_from_related_lists_setup.htm&release=264.0.0&type=5)**  
    Give your users an efficient way to update multiple account-related records in a single action from a related list. To allow bulk updates from related lists, enable bulk edits for the user profile, create a custom button, and add the custom button to the account page layout.
- **[Data Change Request](https://help.salesforce.com/s/articleView?id=ind.lsc_data_change_request.htm&release=264.0.0&type=5)**  
    Use Data Change Request to manage how data changes are submitted, validated, and implemented across the Life Sciences Cloud for Customer Engagement app. Reduce manual corrections, prevent unapproved changes from being applied, and maintain data consistency across both web and mobile apps.
- **[Institution Doctor Accounts](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_account_management_ins_doc.htm&release=264.0.0&type=5)**  
    In countries like Japan, tracking healthcare professional (HCP) interactions at the healthcare organization (HCO) level is a best practice. Institution Doctor Accounts support this practice by creating accounts that represent each HCP's relationship with a specific institution. Your field reps can capture all activities—visits, inquiries, and insights—in these accounts.
- **[Lists and Filters](https://help.salesforce.com/s/articleView?id=ind.lsc_lists_filters.htm&release=264.0.0&type=5)**  
    Use lists and filters to organize and prioritize accounts in the Life Sciences Cloud for Customer Engagement app. Segment accounts to focus on specific engagement strategies, territory priorities, or business objectives.
- **[Next Best Actions](https://help.salesforce.com/s/articleView?id=ind.lsc_next_best_action_setup.htm&release=264.0.0&type=5)**  
    Provide sales reps with scheduled action recommendations. Improve time management and strategic engagement by recommending actions, such as account visits and sending emails, in an optimal sequence.
- **[Next Best Customer](https://help.salesforce.com/s/articleView?id=ind.lsc_next_best_customer.htm&release=264.0.0&type=5)**  
    With the Next Best Customer scores, your field reps can identify the highest priority accounts for their next engagement. Next Best Customer leverages user-configured data, such as engagement history and territory alignment, to rank the accounts that are most likely to respond, so your reps can maximize the impact of each interaction.
- **[Provider Cards for Life Sciences](https://help.salesforce.com/s/articleView?id=ind.lsc_account_management_provider_card_interface.htm&release=264.0.0&type=5)**  
    Provider Cards in Life Sciences Cloud consolidates an account’s information that’s scattered across various objects and fields, such as the provider’s locations and specialties and the user’s scheduled visits, and displays it all in a one place on the mobile. You can choose which records to show in the card. To create provider cards, you can use the predefined template or create them from scratch.
- **[Ratings](https://help.salesforce.com/s/articleView?id=ind.lsc_ratings.htm&release=264.0.0&type=5)**  
    Ratings help prioritize and organize customer accounts into meaningful segments. Field users can use ratings to focus on the right customers, align on relevant accounts, and adjust strategies for maximum efficiency.
- **[Territory Management Batch Jobs](https://help.salesforce.com/s/articleView?id=ind.lsc_territory_management_batch_jobs.htm&release=264.0.0&type=5)**  
    Territory Management relies on automated batch jobs to handle large-scale data processing. The batch jobs align accounts to specific territories, either through explicit mappings loaded from external systems, or based on geographical representations such as zip/postal codes or bricks.
- **[Territory Planning](https://help.salesforce.com/s/articleView?id=ind.lsc_territory_planning_overview.htm&release=264.0.0&type=5)**  
    Territory Planning in Life Sciences Cloud applies Sales Planning segments and Territory Planning rules to account and related healthcare data. It creates account and user to territory associations in Enterprise Territory Management so that territory assignments reflect your commercial planning criteria and goals.

#### See Also

- [_Trailhead_: Account Management Data Model for Life Sciences Cloud](https://trailhead.salesforce.com/content/learn/modules/account-management-data-model-for-agentforce-life-sciences)