---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f3b2d51ac35220543a6890e17942feae28d3c69ae174cb6b1ff2328d9ef4e0e
title: Set Up a Messaging Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_service_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_service_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 18741a8126c14feb5dc3712eec9218984a7cb983f8dc482b39bbd331ff8d3653
description: Create a page where reps message with customers. If you already have voice or other messaging channels set up in Service Cloud, you likely have this page set up already.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Set Up a Messaging Console

Create a page where reps message with customers. If you already have voice or other messaging channels set up in Service Cloud, you likely have this page set up already.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: </p>
              <ul>
                <li><strong>Enterprise</strong> and <strong>Unlimited</strong> Editions for Service Cloud</li>

                <li><strong>Growth</strong> or <strong>Advanced</strong> Editions Marketing Cloud Next</li>

                <li><strong>Pro+</strong>, <strong>Corporate+</strong>, and <strong>Enterprise+</strong> Editions for Marketing
                  Cloud Engagement</li>

              </ul>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d25804e92">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25804e92 ">To create or edit a console app</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25804e92 ">Customize Application AND View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25804e92 ">To create and save Lightning pages in the Lightning App Builder</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25804e92 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter App Manager, and select **App Manager**.
2. Click **New Lightning App**.
3. Name your app, and click **Next**.
4. On the next screen, select:
    
    - **Console Navigation** as the Navigation Style.
    - **Desktop and phone** as Supported Form Factors.
    - **Setup (full set of Setup options)** as the Setup Experience.
5. Click **Next**.
6. Click **Add Utility Item**, and select **Omni-Channel**.
7. Click **Next**.
8. Under Available Items, select **Accounts**, and click the arrow pointing to the Selected Items section. Repeat this step to move **Contacts**, **Messaging Sessions**, and **Messaging Users** to the Selected Items section.
9. Click **Next**.
10. On the Navigation Rules screen, click **Next**.
11. Under Available Profiles, select the user profile that should have access to this console, and click the arrow pointing to the Selected Profiles box. Repeat this step for each profile that you want to give access to.
12. Click **Save & Finish**.
13. From the App Launcher, search for and select your app.
14. In the tab to the right of the App Launcher, select **Messaging Session**.