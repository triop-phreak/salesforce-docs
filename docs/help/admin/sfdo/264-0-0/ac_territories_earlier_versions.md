---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f311551c6462e011569ae2f0a60f90b121d4e692d5fcd42c9416772d02f29f8
title: Setup for Earlier Versions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ac_territories_earlier_versions.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ac_territories_earlier_versions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ae8d19e6518c07f9628f55e1d45f31363a7ead8cb09345b63c8d7259150e44b2
description: Create the automated flows that copy address data from Contact and Affiliation records into Account records.
products:
  - Education
release: "264"
---
# Setup for Earlier Versions

Create the automated flows that copy address data from Contact and Affiliation records into Account records.

If you installed Admissions Connect version 1.16 and earlier, you won’t get the following flows by default.

- Sample: Copy Contact Address to Account
- Sample: Copy Affiliation Address to Account

You can install all unmanaged flows from the [Admissions Connect Flow Installer](https://install.salesforce.org/products/admissions-connect/latest/sample-flows). Or, you can create these flows on your own Here's how.

## Create the Sample: Copy Contact Address Flow

1. From Setup, search for and then select **Flow**.
2. Click **New Flow**, select **Record-Triggered Flow**, and then click **Next**.
3. Click **Auto-Layout** and then enter these values.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20949e100">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20949e103">Value</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e100 ">Object</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e103 ">
                  <strong class="uicontrol">Contact</strong>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e100 ">Trigger the Flow When</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e103 ">
                  <strong class="uicontrol">A record is created or updated</strong>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e100 ">Conditions Requirements</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e103 ">
                  <strong class="uicontrol">Any Condition Is Met (OR)</strong>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e100 ">
                  <p>Condition 1:</p>
                  <ul>
                    <li>
                      <p>Field</p>
                    </li>

                    <li>
                      <p>Operator</p>
                    </li>

                    <li>
                      <p>Value</p>
                    </li>

                  </ul>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e103 ">
                  <p>Condition 1:</p>
                  <ul>
                    <li>
                      <p>
                        <strong class="uicontrol">MailingStreet</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">Is Changed</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">True</strong>
                      </p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e100 ">
                  <p>Condition 2:</p>
                  <ul>
                    <li>
                      <p>Field</p>
                    </li>

                    <li>
                      <p>Operator</p>
                    </li>

                    <li>
                      <p>Value</p>
                    </li>

                  </ul>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e103 ">
                  <p>Condition 2:</p>
                  <ul>
                    <li>
                      <p>
                        <strong class="uicontrol">MailingPostalCode</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">Is Changed</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">True</strong>
                      </p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e100 ">
                  <p>Condition 3:</p>
                  <ul>
                    <li>
                      <p>Field</p>
                    </li>

                    <li>
                      <p>Operator</p>
                    </li>

                    <li>
                      <p>Value</p>
                    </li>

                  </ul>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e103 ">
                  <p>Condition 3:</p>
                  <ul>
                    <li>
                      <p>
                        <strong class="uicontrol">MailingState</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">Is Changed</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">True</strong>
                      </p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e100 ">
                  <p>Condition 4:</p>
                  <ul>
                    <li>
                      <p>Field</p>
                    </li>

                    <li>
                      <p>Operator</p>
                    </li>

                    <li>
                      <p>Value</p>
                    </li>

                  </ul>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e103 ">
                  <p>Condition 4:</p>
                  <ul>
                    <li>
                      <p>
                        <strong class="uicontrol">MailingCountry</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">Is Changed</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">True</strong>
                      </p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e100 ">
                  <p>Condition 5:</p>
                  <ul>
                    <li>
                      <p>Field</p>
                    </li>

                    <li>
                      <p>Operator</p>
                    </li>

                    <li>
                      <p>Value</p>
                    </li>

                  </ul>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e103 ">
                  <p>Condition 5:</p>
                  <ul>
                    <li>
                      <p>
                        <strong class="uicontrol">MailingCity</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">Is Changed</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">True</strong>
                      </p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e100 ">
                  <p>Condition 6:</p>
                  <ul>
                    <li>
                      <p>Field</p>
                    </li>

                    <li>
                      <p>Operator</p>
                    </li>

                    <li>
                      <p>Value</p>
                    </li>

                  </ul>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e103 ">
                  <p>Condition 6:</p>
                  <ul>
                    <li>
                      <p>
                        <strong class="uicontrol">CreatedDate</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">Is Changed</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">True</strong>
                      </p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e100 ">
                  <p>Condition 7:</p>
                  <ul>
                    <li>
                      <p>Field</p>
                    </li>

                    <li>
                      <p>Operator</p>
                    </li>

                    <li>
                      <p>Value</p>
                    </li>

                  </ul>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e103 ">
                  <p>Condition 7:</p>
                  <ul>
                    <li>
                      <p>
                        <strong class="uicontrol">hed__Mailing_County__c</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">Is Changed</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">True</strong>
                      </p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e100 ">When to Run the Flow for Updated Records</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e103 ">
                  <strong class="uicontrol">Every time a record is updated and meets the conditions requirements</strong>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e100 ">Optimize the Flow for</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e103 ">
                  <strong class="uicontrol">Actions and Related Records</strong>
                </td>

              </tr>
            </tbody>
          </table>
4. Click **Done**.
5. Add a **Get Records** element and then enter these values.
    
     
    | Field | Value |
    | --- | --- |
    | Label | EDA Settings |
    | API Name | Get\_EDA\_Settings |
    | Object | **Hierarchy Settings** |
    | Condition Requirements | **None—Get All Hierarchy Settings Records** |
    | Sort Order | **Not Sorted** |
    | How Many Records to Store | **Only the first record** |
    | How to Store Record Data | **Automatically store all fields** |
6. Click **Done**.
7. Add another **Get Records** element and then enter these values.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20949e796">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20949e799">Value</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e796 ">Label</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e799 ">
                  <kbd>Account Record Type</kbd>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e796 ">API Name</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e799 ">
                  <kbd>Get_Account</kbd>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e796 ">Object</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e799 ">
                  <strong class="uicontrol">Account</strong>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e796 ">Condition Requirements</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e799 ">All Conditions Are Met (AND)</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e796 ">
                  <p>Condition 1:</p>
                  <ul>
                    <li>
                      <p>Field</p>
                    </li>

                    <li>
                      <p>Operator</p>
                    </li>

                    <li>
                      <p>Value</p>
                    </li>

                  </ul>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e799 ">
                  <p>Condition 1:</p>
                  <ul>
                    <li>
                      <p>
                        <strong class="uicontrol">Id</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">Equals</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">$Record &gt; Account ID</strong>
                      </p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e796 ">
                  <p>Condition 2:</p>
                  <ul>
                    <li>
                      <p>Field</p>
                    </li>

                    <li>
                      <p>Operator</p>
                    </li>

                    <li>
                      <p>Value</p>
                    </li>

                  </ul>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e799 ">
                  <p>Condition 2:</p>
                  <ul>
                    <li>
                      <p>
                        <strong class="uicontrol">RecordTypeId</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">Equals</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">Hierarchy Settings from Get_EDA_Settings &gt; Administrative Account Record Type</strong>
                      </p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e796 ">Sort Order</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e799 ">
                  <strong class="uicontrol">Not Sorted</strong>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e796 ">How Many Records to Store</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e799 ">
                  <strong class="uicontrol">Only the first record</strong>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e796 ">How to Store Record Data</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e799 ">
                  <strong class="uicontrol">Automatically store all fields</strong>
                </td>

              </tr>
            </tbody>
          </table>
8. Click **Done**.
9. Add a **Decision** element and then enter these values.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20949e1053">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20949e1056">Value</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e1053 ">Label</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e1056 ">
                  <kbd>Verify Account Record Type</kbd>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e1053 ">API Name</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e1056 ">
                  <kbd>Check_Account_Found</kbd>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e1053 ">Label</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e1056 ">
                  <kbd>Match</kbd>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e1053 ">Outcome API Name</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e1056 ">
                  <kbd>Account_Found</kbd>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e1053 ">Condition Requirements to Execute Outcome</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e1056 ">
                  <strong class="uicontrol">All Conditions Are Met (AND)</strong>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e1053 ">
                  <ul>
                    <li>
                      <p>Resource</p>
                    </li>

                    <li>
                      <p>Operator</p>
                    </li>

                    <li>
                      <p>Value</p>
                    </li>

                  </ul>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e1056 ">
                  <ul>
                    <li>
                      <p>
                        <strong class="uicontrol">Account from Get_Account</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">Is Null</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">False</strong>
                      </p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e1053 ">When to Execute Outcome</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e1056 ">
                  <strong class="uicontrol">If the condition requirements are met</strong>
                </td>

              </tr>
            </tbody>
          </table>
10. Click **Default Outcome** and then enter a Label of No Match.
11. Click **Done**.
12. Add an **End** element after the No Match outcome.
13. Add an **Assignment** element after the Match outcome and then enter these values.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20949e1251">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20949e1254">Value</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e1251 ">Label</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e1254 ">
                  <kbd>Stage Account Billing Address</kbd>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e1251 ">API Name</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e1254 ">
                  <kbd>Assign_Account_Billing_Address</kbd>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e1251 ">
                  <p>Variable 1:</p>
                  <ul>
                    <li>
                      <p>Variable</p>
                    </li>

                    <li>
                      <p>Operator</p>
                    </li>

                    <li>
                      <p>Value</p>
                    </li>

                  </ul>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e1254 ">
                  <p>Variable 1:</p>
                  <ul>
                    <li>
                      <p>
                        <strong class="uicontrol">Account from Get_Account &gt; Billing Street</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">Equals</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">$Record &gt; Mailing Street</strong>
                      </p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e1251 ">
                  <p>Variable 2:</p>
                  <ul>
                    <li>
                      <p>Variable</p>
                    </li>

                    <li>
                      <p>Operator</p>
                    </li>

                    <li>
                      <p>Value</p>
                    </li>

                  </ul>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e1254 ">
                  <p>Variable 2:</p>
                  <ul>
                    <li>
                      <p>
                        <strong class="uicontrol">Account from Get_Account &gt; Billing County</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">Equals</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">$Record &gt; Mailing County</strong>
                      </p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e1251 ">
                  <p>Variable 3:</p>
                  <ul>
                    <li>
                      <p>Variable</p>
                    </li>

                    <li>
                      <p>Operator</p>
                    </li>

                    <li>
                      <p>Value</p>
                    </li>

                  </ul>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e1254 ">
                  <p>Variable 3:</p>
                  <ul>
                    <li>
                      <p>
                        <strong class="uicontrol">Account from Get_Account &gt; Billing City</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">Equals</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">$Record &gt; Mailing City</strong>
                      </p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e1251 ">
                  <p>Variable 4:</p>
                  <ul>
                    <li>
                      <p>Variable</p>
                    </li>

                    <li>
                      <p>Operator</p>
                    </li>

                    <li>
                      <p>Value</p>
                    </li>

                  </ul>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e1254 ">
                  <p>Variable 4:</p>
                  <ul>
                    <li>
                      <p>
                        <strong class="uicontrol">Account from Get_Account &gt; Billing ZIP/Postal Code</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">Equals</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">$Record &gt; Mailing Zip/Postal Code</strong>
                      </p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e1251 ">
                  <p>Variable 5:</p>
                  <ul>
                    <li>
                      <p>Variable</p>
                    </li>

                    <li>
                      <p>Operator</p>
                    </li>

                    <li>
                      <p>Value</p>
                    </li>

                  </ul>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e1254 ">
                  <p>Variable 5:</p>
                  <ul>
                    <li>
                      <p>
                        <strong class="uicontrol">Account from Get_Account &gt; Billing State/Province</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">Equals</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">$Record &gt; Mailing State/Province</strong>
                      </p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e1251 ">
                  <p>Variable 6:</p>
                  <ul>
                    <li>
                      <p>Variable</p>
                    </li>

                    <li>
                      <p>Operator</p>
                    </li>

                    <li>
                      <p>Value</p>
                    </li>

                  </ul>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e1254 ">
                  <p>Variable 6:</p>
                  <ul>
                    <li>
                      <p>
                        <strong class="uicontrol">Account from Get_Account &gt; Billing Country</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">Equals</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">$Record &gt; Mailing Country</strong>
                      </p>
                    </li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>
14. Click **Done**.
15. Add an **Update Records** element after the Assignment element and then enter these values.
    
     
    | Field | Value |
    | --- | --- |
    | Label | Copy Address to Account |
    | API Name | Update\_Account |
    | How to Find Records to Update and Set Their Values | **Use the IDs and all field values from a record or record collection** |
    | Record or Record Collection | **Account from Get\_Account** |
16. Click **Done**.
17. Save your flow.
    
    1. Enter a Flow Label, for example, Sample: Copy Contact Address to Account.
    2. Enter a Flow API Name, for example, Sample\_Copy\_Contact\_Address\_to\_Account.
    3. Save your changes.
18. Click **Activate**.

## Create the Sample: Copy Affiliation Address to Account

1. From Setup, search for and then select **Flow**.
2. Click **New Flow**, select **Record-Triggered Flow**, and then click **Next**.
3. Click **Auto-Layout** and then enter these values.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20949e1876">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20949e1879">Value</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e1876 ">Object</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e1879 ">
                  <strong class="uicontrol">Contact</strong>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e1876 ">Trigger the Flow When</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e1879 ">
                  <strong class="uicontrol">A record is created or updated</strong>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e1876 ">Condition Requirements</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e1879 ">
                  <strong class="uicontrol">Any Condition Is Met (OR)</strong>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e1876 ">
                  <p>Condition 1:</p>
                  <ul>
                    <li>
                      <p>Field</p>
                    </li>

                    <li>
                      <p>Operator</p>
                    </li>

                    <li>
                      <p>Value</p>
                    </li>

                  </ul>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e1879 ">
                  <p>Condition 1:</p>
                  <ul>
                    <li>
                      <p>
                        <strong class="uicontrol">Primary_Educational_Institution__c</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">Is Changed</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">True</strong>
                      </p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e1876 ">
                  <p>Condition 2:</p>
                  <ul>
                    <li>
                      <p>Field</p>
                    </li>

                    <li>
                      <p>Operator</p>
                    </li>

                    <li>
                      <p>Value</p>
                    </li>

                  </ul>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e1879 ">
                  <p>Condition 2:</p>
                  <ul>
                    <li>
                      <p>
                        <strong class="uicontrol">Primary_Educational_Institution__c</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">Is Null</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">False</strong>
                      </p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e1876 ">When to Run the Flow for Updated Records</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e1879 ">
                  <strong class="uicontrol">Every time a record is updated and meets the condition requirements</strong>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e1876 ">Optimize the Flow for</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e1879 ">
                  <strong class="uicontrol">Actions and Related Records</strong>
                </td>

              </tr>
            </tbody>
          </table>
4. Click **Done**.
5. Add a **Get Records** element and then enter these values.
    
     
    | Field | Value |
    | --- | --- |
    | Label | EDA Settings |
    | API Name | EDA\_Settings |
    | Object | **Hierarchy Settings** |
    | Condition Requirements | **None—Get All Hierarchy Settings Records** |
    | Sort Order | **Not Sorted** |
    | How Many Records to Store | **Only the first record** |
    | How to Store Record Data | **Automatically store all fields** |
6. Click **Done**.
7. Add another **Get Records** element and then enter these values.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20949e2241">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20949e2244">Value</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e2241 ">Label</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e2244 ">
                  <kbd>Account Record Type</kbd>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e2241 ">API Name</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e2244 ">
                  <kbd>Account_Record_Type</kbd>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e2241 ">Object</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e2244 ">
                  <strong class="uicontrol">Account</strong>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e2241 ">Condition Requirements</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e2244 ">
                  <strong class="uicontrol">All Conditions Are Met (AND)</strong>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e2241 ">
                  <p>Condition 1:</p>
                  <ul>
                    <li>
                      <p>Field</p>
                    </li>

                    <li>
                      <p>Operator</p>
                    </li>

                    <li>
                      <p>Value</p>
                    </li>

                  </ul>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e2244 ">
                  <p>Condition 1:</p>
                  <ul>
                    <li>
                      <p>
                        <strong class="uicontrol">Id</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">Equals</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">$Record &gt; Account ID</strong>
                      </p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e2241 ">
                  <p>Condition 2:</p>
                  <ul>
                    <li>
                      <p>Field</p>
                    </li>

                    <li>
                      <p>Operator</p>
                    </li>

                    <li>
                      <p>Value</p>
                    </li>

                  </ul>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e2244 ">
                  <p>Condition 2:</p>
                  <ul>
                    <li>
                      <p>
                        <strong class="uicontrol">RecordTypeId</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">Equals</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">Hierarchy Settings from EDA_Settings &gt; Administrative Account Record Type</strong>
                      </p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e2241 ">Sort Order</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e2244 ">
                  <strong class="uicontrol">Not Sorted</strong>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e2241 ">How Many Records to Store</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e2244 ">
                  <strong class="uicontrol">Only the first record</strong>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e2241 ">How to Store Record Data</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e2244 ">
                  <strong class="uicontrol">Automatically store all fields</strong>
                </td>

              </tr>
            </tbody>
          </table>
8. Click **Done**.
9. Add a **Decision** element and then enter these values.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20949e2501">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20949e2504">Value</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e2501 ">Label</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e2504 ">
                  <kbd>Verify Account Record Type</kbd>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e2501 ">API Name</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e2504 ">
                  <kbd>Verify_Account_Record_Type</kbd>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e2501 ">Label</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e2504 ">
                  <kbd>Match</kbd>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e2501 ">Outcome API Name</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e2504 ">
                  <kbd>Account_Found</kbd>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e2501 ">Condition Requirements to Execute Outcome</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e2504 ">
                  <strong class="uicontrol">All Conditions Are Met (AND)</strong>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e2501 ">
                  <ul>
                    <li>
                      <p>Resource</p>
                    </li>

                    <li>
                      <p>Operator</p>
                    </li>

                    <li>
                      <p>Value</p>
                    </li>

                  </ul>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e2504 ">
                  <ul>
                    <li>
                      <p>
                        <strong class="uicontrol">Account from Account_Record_Type</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">Is Null</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">False</strong>
                      </p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e2501 ">When to Execute Outcome</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e2504 ">
                  <strong class="uicontrol">If the condition requirements are met</strong>
                </td>

              </tr>
            </tbody>
          </table>
10. Click **Default Outcome** and then enter a Label of No Match.
11. Click **Done**.
12. Add an **End** element after the No Match outcome.
13. Add an **Assignment** element after the Match outcome and then enter these values.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20949e2699">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20949e2702">Value</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e2699 ">Label</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e2702 ">
                  <kbd>Stage Account Billing Address</kbd>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e2699 ">API Name</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e2702 ">
                  <kbd>Stage_Account_Billing_Address</kbd>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e2699 ">
                  <p>Variable 1:</p>
                  <ul>
                    <li>
                      <p>Variable</p>
                    </li>

                    <li>
                      <p>Operator</p>
                    </li>

                    <li>
                      <p>Value</p>
                    </li>

                  </ul>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e2702 ">
                  <p>Variable 1:</p>
                  <ul>
                    <li>
                      <p>
                        <strong class="uicontrol">Account from Account_Record_Type &gt; Billing Street</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">Equals</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">$Record &gt; Primary Educational Institution &gt; Billing Street</strong>
                      </p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e2699 ">
                  <p>Variable 2:</p>
                  <ul>
                    <li>
                      <p>Variable</p>
                    </li>

                    <li>
                      <p>Operator</p>
                    </li>

                    <li>
                      <p>Value</p>
                    </li>

                  </ul>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e2702 ">
                  <p>Variable 2:</p>
                  <ul>
                    <li>
                      <p>
                        <strong class="uicontrol">Account from Account_Record_Type &gt; Billing City</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">Equals</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">$Record &gt; Primary Educational Institution &gt; Billing City</strong>
                      </p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e2699 ">
                  <p>Variable 3:</p>
                  <ul>
                    <li>
                      <p>Variable</p>
                    </li>

                    <li>
                      <p>Operator</p>
                    </li>

                    <li>
                      <p>Value</p>
                    </li>

                  </ul>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e2702 ">
                  <p>Variable 3:</p>
                  <ul>
                    <li>
                      <p>
                        <strong class="uicontrol">Account from Account_Record_Type &gt; Billing Country</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">Equals</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">$Record &gt; Primary Educational Institution &gt; Billing Country</strong>
                      </p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e2699 ">
                  <p>Variable 4:</p>
                  <ul>
                    <li>
                      <p>Variable</p>
                    </li>

                    <li>
                      <p>Operator</p>
                    </li>

                    <li>
                      <p>Value</p>
                    </li>

                  </ul>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e2702 ">
                  <p>Variable 4:</p>
                  <ul>
                    <li>
                      <p>
                        <strong class="uicontrol">Account from Account_Record_Type &gt; Billing State/Province</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">Equals</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">$Record &gt; Primary Educational Institution &gt; Billing State/Province</strong>
                      </p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e2699 ">
                  <p>Variable 5:</p>
                  <ul>
                    <li>
                      <p>Variable</p>
                    </li>

                    <li>
                      <p>Operator</p>
                    </li>

                    <li>
                      <p>Value</p>
                    </li>

                  </ul>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e2702 ">
                  <p>Variable 5:</p>
                  <ul>
                    <li>
                      <p>
                        <strong class="uicontrol">Account from Account_Record_Type &gt; Billing Zip/Postal Code</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">Equals</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">$Record &gt; Primary Educational Institution &gt; Billing Zip/Postal Code</strong>
                      </p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e2699 ">
                  <p>Variable 6:</p>
                  <ul>
                    <li>
                      <p>Variable</p>
                    </li>

                    <li>
                      <p>Operator</p>
                    </li>

                    <li>
                      <p>Value</p>
                    </li>

                  </ul>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20949e2702 ">
                  <p>Variable 6:</p>
                  <ul>
                    <li>
                      <p>
                        <strong class="uicontrol">Account from Account_Record_Type &gt; Billing County</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">Equals</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">$Record &gt; Primary Educational Institution &gt; Billing County</strong>
                      </p>
                    </li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>
14. Click **Done**.
15. Add an **Update Records** element after the Assignment element and then enter these values.
    
     
    | Field | Value |
    | --- | --- |
    | Label | Copy Address to Account |
    | API Name | Update\_Account |
    | How to Find Records to Update and Set Their Values | **Use the IDs and all field values from a record or record collection** |
    | Record or Record Collection | **Account from Account\_Record\_Type** |
16. Click **Done**.
17. Save your flow.
    
    1. Enter a Flow Label, for example, Sample: Copy Affiliation Address to Account.
    2. Enter a Flow API Name, for example, Sample\_Copy\_Primary\_Education\_Institution\_Affiliation\_Address\_to\_Account.
    3. Save your changes.
18. Click **Activate**.