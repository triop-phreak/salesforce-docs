---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 847544477bab50af4333207dc0aa1bc8b888b1776a7aefb7e29523b2e94979ff
title: Perform Cycle Counts with the Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/is_perform_counts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.is_perform_counts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee7fde2496e80806099c4bffd4cbb28f887aa4ea9f69ff30513cd48a8a88f66e
description: Complete the cycle counts assigned to you using Intelligent Sales on the Salesforce mobile app. The Cycle Counts page shows your assigned counts. And you don’t have to worry about looking up the latest expected numbers for your products because Intelligent Sales automatically pulls in all that data for you.
products:
  - Life Sciences
release: "264"
---
# Perform Cycle Counts with the Mobile App

Complete the cycle counts assigned to you using Intelligent Sales on the Salesforce mobile app. The Cycle Counts page shows your assigned counts. And you don’t have to worry about looking up the latest expected numbers for your products because Intelligent Sales automatically pulls in all that data for you.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> editions
                with Health Cloud or Life Sciences Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d71394e67">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71394e67 ">To start a visit</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71394e67 ">Handled through <code>VisitAccess</code> and <code>VisitorAccess</code>
              Apex triggers</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71394e67 ">To execute a visit task</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71394e67 ">
              <ul>
                <li>“Read”, “Edit”, and “View All Records” on Generic Visit Tasks, Generic Visit
                  Task Contexts, Generic Visit Task Context Relations, Generic Visit Key
                  Performance Indicators</li>

                <li>Run Flows</li>

                <li>Other necessary permissions based on the custom visit actions flows configured
                  by the admin</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71394e67 ">To end a visit</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71394e67 ">
              <ul>
                <li>Handled through <code>VisitAccess</code> and
                  <code>VisitorAccess</code> Apex triggers
                </li>

                <li>“Read” and “View All Records” on Generic Visit Tasks</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Only the primary visitor can initiate a visit task. So we recommend that only primary visitors start and end a visit.

If you’re counting a serialized inventory, simply scan the barcodes of your products and Intelligent Sales counts the serial numbers for you. On the other hand, if you’re counting products without serial numbers, you still need to manually count the numbers and enter them into the mobile app.

1. Go to the Cycle Counts page on the Salesforce mobile app.
2. Tap the cycle count you want to start.
3. Tap **Start Visit**.
    
    You can see the time elapsed for this count on your screen in the HH:MM format.
4. Tap the visit task that tells you to count your inventory.
5. On the Cycle Count Products screen, enter the quantity you counted for each product (for products without serial numbers) or tap the Barcode Scanner icon (for products with serial numbers).
    
    If your count only has products without serial numbers, you can skip to step 9.
6. Use the barcode scanner to scan your products.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_tip.png)
    
    Tip Make sure to keep your mobile device steady and have only one barcode in the scanner’s focus area. If you have too many codes in the focus area, the scanner doesn’t recognize them.
7. After you’re done scanning barcodes, tap **Done** to see the list of serial numbers you scanned.
    
    You can also add serial numbers manually, scan more serial numbers, or remove serial numbers on this screen.
8. When you’re sure that you have the required serial numbers for the product you counted, tap **Save**.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_warning.png)
    
    Warning Make sure that you’ve recorded all the serial numbers for the product before saving. You can’t make changes to this list after you save it. If you need to make changes, you have to start from scratch.
9. After you’ve recorded the quantities for every product, tap **Complete Count** and select **Complete**.
    
    If your admin has configured any custom flows for visit actions, such as marking lost inventory or transferring products, tap the **Actions** icon to launch that flow. If there aren’t any compatible flows configured in your org, the Actions icon doesn’t work.
10. After all required tasks are complete, tap **End Visit**.
11. Enter any comments you have and select **Complete Visit** to close the count.
    
    And that’s it, you’re done! You can find the numbers for the expected quantities and the counted quantities in the Key Performance Indicator records associated with the cycle count visit record.