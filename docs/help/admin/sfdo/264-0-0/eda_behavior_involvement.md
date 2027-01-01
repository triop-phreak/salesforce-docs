---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 58092c944e64a7f05d3ef15df9960f900dc66fefd84afa573111eb277bbcb08d
title: Behavior Involvement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/eda_behavior_involvement.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.eda_behavior_involvement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c9d33e2c2509d41c300832b51f0f9e3507ec1f7ce8dcb54bf7d7ae7b6cf1462
description: Behavior Involvement lets you associate individuals with a behavior event that's tracked as a Case.
products:
  - Education
release: "264"
---
# Behavior Involvement

Behavior Involvement lets you associate individuals with a behavior event that's tracked as a Case.

- **[Sample Uses for Behavior Involvement](https://help.salesforce.com/s/articleView?id=sfdo.eda_behavior_involvement.htm&release=264.0.0&type=5)**  
    Understanding a student or faculty member's role in a behavior event can help you develop appropriate responses. The Behavior Involvement object can help you track behavior events.
- **[Configure Behavior Involvement](https://help.salesforce.com/s/articleView?id=sfdo.eda_behavior_involvement.htm&release=264.0.0&type=5)**  
    Keep the Behavior Involvement object up to date.
- **[Create a Behavior Involvement Record](https://help.salesforce.com/s/articleView?id=sfdo.eda_behavior_involvement.htm&release=264.0.0&type=5)**  
    Use these steps to create a behavior involvement record in Education Data Architecture.

## Sample Uses for Behavior Involvement

Understanding a student or faculty member's role in a behavior event can help you develop appropriate responses. The Behavior Involvement object can help you track behavior events.

- University—Track involvement of a student who might be the victim of a theft, a roommate who might be a perpetrator of the theft, and a Resident Advisor who might be a witness or reporter of the theft.
- K-12—Track involvement of a student who might be the victim of a bullying incident, another student who might be the perpetrator, and a faculty member who might be a witness or reporter of the incident.
- Any educational institution—Track the frequency of a certain person’s involvement in behavior events or the frequency of certain types of events at your institution.

## Configure Behavior Involvement

Keep the Behavior Involvement object up to date.

### Keep Up with Behavior Involvement Updates

Consider these updates, depending on which version of

Education Data Architecture

you originally installed:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22949e130">If Installed Before Version</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22949e133">Configuration Task</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d22949e130 ">1.83</td>

                <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d22949e133 ">
                  <ul>
                    <li>
                      <p>Manually add the Behavior Involvements related list to the Contact page
                        layout and Case page layout (for the Incident record type). Learn about
                        updating page layouts in <a href="https://help.salesforce.com/s/articleview?id=sfdo.eda_display_cust_obj_post_rel.htm" target="_blank">Display a New Custom Object After a Product Release</a>.
                      </p>
                    </li>

                    <li>
                      <p>Configure Case and Behavior Response as described in <a href="https://help.salesforce.com/s/articleview?id=sfdo.eda_case.htm" target="_blank">Configure Case</a> and <a href="https://help.salesforce.com/s/articleview?id=sfdo.eda_behavior_response.htm" target="_blank">Configure Behavior Response</a>.</p>
                    </li>

                  </ul>
                </td>

              </tr>






            </tbody>
          </table>

## Create a Behavior Involvement Record

Use these steps to create a behavior involvement record in Education Data Architecture.

Before you create a Behavior Involvement record, first create a Case record. See [Case](https://help.salesforce.com/s/articleview?id=sfdo.eda_case.htm) .

1. From the Case record for this event, click **New** in the Behavior Involvement related list.
2. Enter a Contact name and the person's Role in the event. Don’t change the Case Number.
3. Click **Save & New** to create a Behavior Involvement record for each person involved in the incident, or click **Save** after you've entered the last person involved.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/images/icon_tip.png)

Tip As a next step, create Behavior Response records to track post-incident actions for the people involved. See [Behavior Response](https://help.salesforce.com/s/articleview?id=sfdo.eda_behavior_response.htm) .