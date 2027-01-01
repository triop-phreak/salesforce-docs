---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a449a4c802a6ccd6cbb57b7a5d9116987b1d10c0f6364b5e9a5da96f5bde5858
title: Display Segment Membership in Merge Fields (Example)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_point_decision_display_seg_membership_in_merge_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_point_decision_display_seg_membership_in_merge_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 100ec6e1f5c9e997e5d4bcbe6612360bc0174c6890bc220a52096c3e0fe78234
description: To deliver Data 360 segment membership IDs on your website, use merge fields. In this example, we show you how to personalize customer experience by displaying Data 360 segment membership information on your website.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Display Segment Membership in Merge Fields (Example)

To deliver Data 360 segment membership IDs on your website, use merge fields. In this example, we show you how to personalize customer experience by displaying Data 360 segment membership information on your website.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d4315e46">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4315e46 ">To add merge fields to personalization decisions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4315e46 ">
              <p>Create and Edit <span>Personalization Points</span></p>
              <p style="margin-bottom:0;">Create and Edit Personalization Decisions</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Create a Manual Content personalization response template and add Segments as a personalization attribute. See [Configure a Personalization Content Schema](https://help.salesforce.com/s/articleView?id=mktg.persnl_content_schema_configure.htm&language=en_US).
2. Create a Handlebars web experience template for your website connector.
    
    This enables business users to select the template in the Web Personalization Manager (WPM) and deliver segment membership data directly to the page. See [Create an Experience Template](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_template_create.htm&type=5&language=en_US).
3. [Create a personalization point](https://help.salesforce.com/s/articleView?id=mktg.mc_persnl_personalization_point_configure.htm&release=264.0.0&type=5 "When you configure a personalization point, you define the data space that the personalization point uses for data and the profile data graph to use for making decisions. You also select a personalization type to define the kind of personalization to provide and a schema to ensure that decision responses appear in a consistent format.") using the response template you created in step 1.
    
    The personalization point acts as the bridge between your data and the web experience.
4. [Add a decision](https://help.salesforce.com/s/articleView?id=mktg.persnl_personalization_point_decision_add.htm&release=264.0.0&type=5 "A decision consists of targeting rules. The personalization point uses the decision to determine whether the individual who is engaging with your website or app is eligible to receive personalization content.") to the personalization point.
5. Configure a Segment Memberships merge field on the available personalization attribute. See [Add a Merge Field](https://help.salesforce.com/s/articleView?id=mktg.persnl_point_decision_add_merge_fields.htm&release=264.0.0&type=5 "To include profile data in personalization decision text, use merge fields.").
    
    To ensure that the necessary data is available to the page at runtime, make sure that the profile data graph used in your personalization point includes the Segments object related to the root DMO. Additionally, within the Data Graph definition, verify that the Segment ID field is selected
6. Update the sitemap.
    
    To ensure that the segment memberships returned in a personalization decision response are properly written to both the console and window object, add this snippet to the sitemap or directly to the site.
    
    ```javascript
    /* START: External Segments */
    SalesforceInteractions.Personalization.Config.ContentZoneHandler.set("Export_Segments", {
      onReady: (content) => {
        let segments = []
        try { 
          segments = JSON.parse(content) 
        } catch(err) {
          // Handle parsing error
        }
        console.log("segments returned are: ", segments);
        window.sfdcSegments = segments;
      }
    });
    /* END: External Segments */
    ```
7. Deploy a new experience to your site using Web Personalization Manager (WPM).
    1. Open Web Personalization Manager on your website and navigate to the target page. See [Access Web Personalization Manager](https://help.salesforce.com/s/articleView?id=mktg.persnl_wpm_access_web_personalization_manager.htm&type=5&language=en_US).
    2. Create an experience and select **Configure Embedded Content**.
    3. Select your segment's personalization point and click **Next**.
    4. In the Location panel, set your target.
        
        - To target the current page, use **Page URL** or **Page Type**.
        - To target every page, use **URL Address** with a wildcard (for example, https://example.com/\*).
    5. In the Display Method section, select **Content Zone Handler** and select the content zone that you added while configuring the sitemap.
    6. Publish the experience on the site. See [Publish a Personalization Experience](https://help.salesforce.com/s/articleView?id=mktg.persnl_wpm_export_and_publish.htm&type=5&language=en_US).