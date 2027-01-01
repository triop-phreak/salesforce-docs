---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5459d03fd06c93b3a23f3a6f3817e5241e10ac350bad3d3480e3ac5125407454
title: Create A/B Test Content
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_ceb_create_ab_test_content.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_ceb_create_ab_test_content.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5da6e69dd5b13bca2ef0f5983b9ac8700b27c5dc578e58897d77800f5744241b
description: Create A/B test content in Content Builder. Use this block to create two different content areas and track which content performs better during an A/B Test. A/B Test works with Content Builder emails for testing content areas only. You can’t use the A/B Test block to test emails, From Name, Subject Line, Preheaders, and Time with Content Builder emails.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Create A/B Test Content

Create A/B test content in Content Builder. Use this block to create two different content areas and track which content performs better during an A/B Test. A/B Test works with Content Builder emails for testing content areas only. You can’t use the A/B Test block to test emails, From Name, Subject Line, Preheaders, and Time with Content Builder emails.

Before and after you build your content, see Create Content Blocks for more details.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_content_creation-264-0-0-production-enus/c72df6c9-19b1-4beb-9186-b42e61e7738b/images/icon_note.png)

Note To use this feature, you must have user permissions to access Content Builder.

1. To select content for content A, click **Browse**.
2. To select content for content B, click **Browse**.
3. Click **Save**.
4. Fill in the following fields:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4091e84">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4091e87">Steps to Follow</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4091e84 ">Name</td>

                <td data-label="Steps to Follow" class="slds-cell-wrap" style="vertical-align:top;" headers="d4091e87 ">Enter an internal name. The name is what you and other users see in your folders.
                  Subscribers can’t see this name.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4091e84 ">External Key</td>

                <td data-label="Steps to Follow" class="slds-cell-wrap" style="vertical-align:top;" headers="d4091e87 ">Enter a unique identifier that can developers can use in API calls to access objects
                  programmatically.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4091e84 ">Location</td>

                <td data-label="Steps to Follow" class="slds-cell-wrap" style="vertical-align:top;" headers="d4091e87 ">This field shows the folder name. Click Change to choose a different folder.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4091e84 ">Tags</td>

                <td data-label="Steps to Follow" class="slds-cell-wrap" style="vertical-align:top;" headers="d4091e87 ">
                  <p>To associate the message with a tag, follow the steps: </p>
                  <ul>
                    <li>Click <strong class="uicontrol">Add</strong>. </li>

                    <li>Enter the name of a tag. </li>

                    <li>Click <strong class="uicontrol">Done</strong>.</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4091e84 ">Business Units</td>

                <td data-label="Steps to Follow" class="slds-cell-wrap" style="vertical-align:top;" headers="d4091e87 ">
                  <p>The shared content is initially shared to the All Content folder for the selected
                    business units. Any user with update permissions in a recipient business unit can edit
                    that content. Those changes apply to that content for all business units. Learn more
                    about Sharing Content. </p>
                  <p>To share this content, follow these steps: </p>
                  <ul>
                    <li>Click <strong class="uicontrol">Change</strong>. </li>

                    <li>You can share content as described: <ul>
                        <li>All Business Units: This option shares content across the entire
                          enterprise and to all future business units, including business units
                          your account can’t access due to login restrictions. </li>

                        <li>Custom: This options shares content to any business units you can
                          access. You can share to any number of business units. To select all
                          children and grandchild, click Select Children. Clicking select children
                          doesn’t insure future children business units are included. </li>

                      </ul>
                    </li>

                    <li>Click <strong class="uicontrol">Save</strong>.</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4091e84 ">Channel Permissions</td>

                <td data-label="Steps to Follow" class="slds-cell-wrap" style="vertical-align:top;" headers="d4091e87 ">Use channel permissions to indicate which channels (such as Mobile, Email, or
                  Social) can use this content.</td>

              </tr>
            </tbody>
          </table>
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_content_creation-264-0-0-production-enus/c72df6c9-19b1-4beb-9186-b42e61e7738b/images/icon_note.png)
    
    Note The Tracking > Email Overlay View for emails that use A/B Test content blocks show only one of the content blocks, regardless of whether you select the job details for block A or block B. The tracking results are unique to the job but the email preview doesn’t show A & B respectively, but only displays a single default block for each job. A/B testing of separate emails that don’t use A/B Test content block show the unique email for the job whose tracking you select to view.

- **[Modify A/B Content](https://help.salesforce.com/s/articleView?id=mktg.mc_ceb_modify_ab_content.htm&release=264.0.0&type=5)**  
    Make changes to A/B content blocks in Content Builder.