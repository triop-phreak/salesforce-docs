---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c4b5dcb225fade405b65e8e60425c9b62af2798c335ff68635b31ea89d7b9fd
title: Set Up a Merchandiser User for the Consumer Goods Cloud Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cgre_mobile_app_merchandiser_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cgre_mobile_app_merchandiser_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e410d27b3a01e15c36fee0850ba7ac07494cddcb328429ce11ecf350f84378f6
description: Set up a merchandiser user with the licenses, permission sets, data access, mobile sync access, and record sharing required to use the Consumer Goods Cloud mobile app.
products:
  - Consumer Goods
release: "264"
---
# Set Up a Merchandiser User for the Consumer Goods Cloud Mobile App

Set up a merchandiser user with the licenses, permission sets, data access, mobile sync access, and record sharing required to use the Consumer Goods Cloud mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Edition</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d10586e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10586e59 ">To manage users and permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10586e59 ">System Administrator or User Management Admin</td>

          </tr>
        </tbody>
      </table>

Complete every part of this setup before the user's first login to prevent login and sync issues and incomplete app data.

1. From Setup, enter Users in the Quick Find box, and then select **Users**.
2. Click **New User** and enter the user details. Select Salesforce as the User License and Standard User as the Profile. Save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_execution_on_core-264-0-0-production-enus/4f5bdb53-0aec-42e6-b78a-03c94cba4e42/images/icon_note.png)
    
    Note A custom profile isn't required. Keep the profile minimal and assign or revoke app-specific access through permission sets.
3. On the user detail page, in the Permission Set License Assignments related list, click **Edit Assignments**.
4. Select these five permission set licenses and save before assigning feature permission sets:
    
    - Action Plans
    - Actionable Segmentation
    - Consumer Goods Cloud Mobile Sync User
    - Generic Visit Foundation
    - Industries Visit
    - Lightning Retail Execution Plus
    - Order Capture for Consumer Goods
    - Promotion Execution
    - Retail Execution Foundation
    - Visit Execution
5. In the Permission Set Assignments related list, click **Edit Assignments**.
6. Assign these standard feature permission sets and the mobile sync permission set to the user, and then save.
7. In the Permission Set Assignments related list, click **Edit Assignments**, select Mobility M2C Merchandiser Custom Permissions (Mobility\_M2C\_Merchandiser\_CustomPermissions), then save.
8. Establish record access and organizational assignments before the user logs in for the first time:
    
    - Enable record sharing for Internal Organization Unit (InternalOrganizationUnit) records.
    - Enable record sharing for Internal Organization Unit User (InternalOrgUnitUser) junction records that associate the user with the appropriate Internal Organization Unit.
    - Set the default internal sharing access for Operating Hours to Public Read Only. This setting prevents a console error during the initial sync after login.

**Custom Permission Set Access**

This custom permission set provides the object and field-level access that the Consumer Goods Cloud mobile app requires at run time:

**Object Access Tiers Provided:**

- Create, read, update, and delete: Visit, RetailVisitKpi, AssessmentTask, AssessmentIndValue, Task, Route, RoutePoint, ContentVersion, AssortmentProduct, ContentDocumentLink, and AccountRole.
- Create and update: Event, Account, Contact, AccountInternalOrgUnit, and AccountTeamMemberPeriod.
- Update: AccountVisitSchedulePlan, User, and InternalOrgUnitUser.
- Create: Asset, Assortment, and StoreAssortment.
- Read: Product2, ProductCatalog, ProductCategory, Promotion and Promotion\* families, TradePromotion\* family, AssessmentDefinition family, AsmtTskDef family, Territory2, Tour, TimeSlot, Location, OperatingHours, InternalOrganizationUnit, ActionableList and ActionableListMember, Presentation\* family, VisitSpec, UnitOfMeasure, ProductUnitOfMeasure, and related classification and hierarchy objects.

**Field-Level Security Provided:**

- Read access: Task.Type, Event.Type, Product2.GlobalTradeItemNumber, Product2.IsCompetitiveProduct, Product2.ProductShortCode, Product2.ShortDescription, Asset.ManufactureDate, Asset.InStoreLocationId, ProductUnitOfMeasure.IsBaseUnit, and ProductUnitOfMeasure.UsageType.
- Editable access: Account.AccountNumber, Promotion.DisplayName, AssessmentTask.Comments (The app writes to AssessmentTask.Comments from DsBoIssueNote\_sfc and reads it from survey/question data sources).

**Verify Merchandiser User Setup**

Verify that the merchandiser user setup is complete before the user logs in to the mobile app:

- User has the Salesforce user license and Standard User profile.
- User has permission set licenses: ActionPlansPsl, LightningRetailExecutionPlusPsl, IndustriesVisitPsl, IndustriesSalesExcellencePsl, and DataPipelinesAddOnPsl.
- User has permission sets: Actionable Segmentation, Action Plans, Consumer Goods Cloud Mobile Sync User, Data Pipelines Add On User, Industries Visit, Lightning Retail Execution Plus, and Mobility M2C Merchandiser Custom Permissions.
- Record sharing is enabled for InternalOrganizationUnit and InternalOrgUnitUser records.