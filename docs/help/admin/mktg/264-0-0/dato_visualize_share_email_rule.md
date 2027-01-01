---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 77eb50f14d0adc5aaceb358b41434f022775f150c2cc2812f361820d3153211d
title: Create an Email Rule
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_visualize_share_email_rule.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_visualize_share_email_rule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8275d3a4d89348ceab97100140d1ccd8ee34731592bae29f666e4a5177a12594
description: Create a rule to trigger an email. You can schedule email alerts based on specific KPIs or by a particular date and time. Use rules to stay updated on the progress of your data.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create an Email Rule

Create a rule to trigger an email. You can schedule email alerts based on specific KPIs or by a particular date and time. Use rules to stay updated on the progress of your data.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d18722e38">REQUIRED USER ROLE</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED USER ROLE" class="slds-cell-wrap" style="vertical-align:top;" headers="d18722e38 ">To create an email rule</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18722e38 ">Admin and Power User</td>

          </tr>
        </tbody>
      </table>

1. Go to the dashboard page or widget you want to share.
2. Click the **Share** icon.
3. Click **Email**
4. Click **Create Rule** and define the rule.
    
    ![create email share rule](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/visualize/dato_viz_share_email_rule.png)
    
    1. In the **General** section name your rule (1) In the destination section, add the email address you are creating a rule for (2).
    2. In the **Content** section add a message or information you want to share (3).
    3. You can add queries to your rule to make the data dynamic and interactive (4). When you add a query to your content be sure that the measurements and dimensions you selected are available in your data.
    4. To add more dimensions or measurements select them from the dropdown.
5. In the **Trigger** section, define the trigger for your alert:
    
    ![share email trigger](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/visualize/dato_viz_share_email_trigger.png)
    
    1. Choose whether it’s by time or by event (1).
    2. If you’re using by event, select the measurement to apply (2) and the operator (3).
    3. Add a value (4). For example, you want to be notified when your Message Total Clicks drops below 100.
    4. You can add a dimension (5). If you’re creating a rule from a widget that already contains a dimension, it’s automatically populated.
    5. Define how often you want to check if the conditions are true (6).
6. In the **Filters** section, you can see all the filters that are applied to your rule and edit the date range. On the right you can see a preview of the email you are sending.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)
    
    Note When creating a rule that is scheduled to run in the future, it is recommended to set the date range as a relative date. For example **Last week**. This ensures that the data from the rule is always relevant.
7. When you are finished click **Create Rule**.