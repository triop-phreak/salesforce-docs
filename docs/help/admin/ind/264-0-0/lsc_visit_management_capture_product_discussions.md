---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fea9095ca0e28355a0373a40a946dc47e1e3c0974d6909d8ea0bb9431e98c5ca
title: Capture Product Discussions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_visit_management_capture_product_discussions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_capture_product_discussions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07dbb5042dede19c860babacdf54d76c599c020c79f92d4ac140206e93edd42d
description: Configure product discussions to capture qualitative insights during visits. Set up custom fields, related lists, and discussion rules for field reps.
products:
  - Life Sciences
release: "264"
---
# Capture Product Discussions

Configure product discussions to capture qualitative insights during visits. Set up custom fields, related lists, and discussion rules for field reps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Available in: Lightning Experience</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d254632e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d254632e72 ">To manage visit settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d254632e72 ">Life Sciences Commercial Admin permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d254632e72 ">To create and save Lightning pages in Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d254632e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From the object management settings for product discussions, create custom fields and record types.
    
    If you add a custom lookup field that uses a lookup filter, review [Considerations for Lookup Filters](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_configure_visit_engagement_page.htm&release=264.0.0&type=5 "The Visit Engagement page is the primary workspace for field users during a visit with their customers. It includes a configurable sidebar for navigation and a main form for data entry."). The Visit Engagement page's lookup pickers support literal filter criteria only and silently ignore dependent, field-to-field filters.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)
    
    Important Don't add the Provider Visit Product Detailing field (ProviderVisitProductDtlId) to the Provider Visit Product Discussion page layout. The Visit Engagement page sets this parent relationship when the visit is saved or submitted. If the field is on the layout, it's required, and users can select a product detailing from a different visit. That selection attaches the discussion to the wrong visit, so the current visit loses the discussion and another visit shows notes that don't belong to it.
2. If needed, [configure field dependencies](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_configure_dependent_picklists.htm&release=264.0.0&type=5 "Filter the picklist values that field users see during visits based on a controlling field value. Configure standard field dependencies so that dependent picklist fields show only relevant options when users select a controlling field value. Users see fewer irrelevant options and can log information more efficiently.") on the product discussion object to filter picklist values based on a controlling field.
    
    When field users select a controlling field value during a visit, the dependent picklist shows only the mapped values. If the controlling field has no value selected, users can't select a value in the dependent field.
3. From the object management settings for visits, go to **Page Layouts**.
4. Add the **Provider Visit Product Discussions** related list to the layout.
    
    This related list activates the Add Discussion link inside the Product Detailing card.
5. From the App Launcher, find and select **Life Sciences Commercial**, and then select **Admin Console**.
    1. Select **Visit Administration**, and then select **Product Discussion Settings**.
    2. Select a product and move the applicable record types to the Selected list.
    3. For each record type, configure rules such as requiring a discussion or limiting to one discussion.
6. Return to the **Admin Console** and select **Trigger Handler Administration**.
7. Activate the **ProviderVisitProdDiscussionLockHandler** trigger handler.
    
    This handler applies only to the desktop site. For the mobile app, this logic is built in.
8. Generate the metadata cache. See [Generate Metadata Cache](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_generate_metadata_cache.htm&release=264.0.0&type=5 "Sync your configuration changes to the Life Sciences Cloud Mobile app by generating a metadata cache. This generated metadata cache includes object schemas and metadata definitions that the mobile app stores locally to support both online and offline modes. Generate a new metadata cache whenever you update Lightning record pages, page layouts, object or schema changes, new or modified feature settings, or permission updates.").

#### See Also

- [Trigger Handler Administration](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handler_administration.htm&release=264.0.0&type=5 "View and activate trigger handlers in the Life Sciences Customer Engagement Admin Console.")
- [Trigger Handlers by Object](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handlers_objects.htm&release=264.0.0&type=5 "Review the names, descriptions, and trigger conditions of the trigger handlers associated with each object.")