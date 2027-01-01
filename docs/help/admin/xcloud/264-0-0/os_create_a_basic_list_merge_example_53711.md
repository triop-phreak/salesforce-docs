---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 20219ba7dd0ba4ab32a636b02e6eaf3d063e52281c9c41be0ce483617dcef327
title: Create a Basic List Merge Example
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_a_basic_list_merge_example_53711.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_basic_list_merge_example_53711.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2cd2fb3d0dbcc9ad3aa726541573ceaa58db660af6a6d9a4b3db96815f47724
description: In this example, the first Integration Procedure retrieves all Contacts with the same AccountId in two lists, one containing addresses, the other birthdates. It then merges the two lists into one.
release: "264"
---
# Create a Basic List Merge Example

In this example, the first Integration Procedure retrieves all Contacts with the same AccountId in two lists, one containing addresses, the other birthdates. It then merges the two lists into one.

If you're using the designer on a managed package, you can download a data pack of this example from [here](https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/3m000000nWqN/Etf2uEM89n7jig8W.T_X7chh2AU1fSnY5vJCEMexXYU).

The Integration Procedure has these components:

1. An Omnistudio Data Mapper Extract Action component named DRExtractAddresses
2. A Data Mapper Extract Action component named DRExtractBirthdates
3. A List Action named ListAction1
4. A Response Action named ResponseAction1

1. Create the Data Mapper Extract that the DRExtractAddresses component calls. Name it GetAddresses and configure it with these settings: <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d52984e53-option" id="d52984e57">Extract</th>

            <td style="vertical-align:top;" headers="d52984e53-desc d52984e57">A Contact extract step set to&nbsp;contact <kbd>AccountId =
                id</kbd>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d52984e53-option" id="d52984e69">Output</th>

            <td style="vertical-align:top;" headers="d52984e53-desc d52984e69">These mappings:<ul>
                <li><kbd>contact:Id</kbd> to <kbd>contact:id</kbd>
                </li>
                <li><kbd>contact:FirstName</kbd>&nbsp;to&nbsp;<kbd>contact:firstName</kbd>
                </li>
                <li><kbd>contact:LastName</kbd>&nbsp;to&nbsp;<kbd>contact:lastName</kbd>
                </li>
                <li><kbd>contact:MailingStreet</kbd>&nbsp;to&nbsp;<kbd>contact:street</kbd>
                </li>
                <li><kbd>contact:MailingCity</kbd>&nbsp;to&nbsp;<kbd>contact:city</kbd>
                </li>
                <li><kbd>contact:MailingState</kbd>&nbsp;to&nbsp;<kbd>contact:state</kbd>
                </li>
              </ul>

            </td>

          </tr>
        </tbody></table>
    
    If you aren't sure how to create a Data Mapper Extract, see the examples in [Omnistudio Data Mapper Extract Examples](https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_extract_examples_46190.htm&release=264.0.0&type=5 "Data Mapper Extract examples demonstrate object relationships, paging with data values, paging with offsets, and relationship notation.").
2. Create the Data Mapper Extract that the DRExtractBirthdates component calls:
    1. Clone the GetAddresses Data Mapper and name the clone GetBirthdates.
    2. Go to the Create Mapping page, and delete the city, state, and street mappings. If you're using the designer on a managed package, go to the Output tab, and delete the city, state, and street mappings.
    3. Add a mapping from contact:Birthdate to contact:birthdate.
3. From the App Launcher, find and select **Integration Procedures**.
4. Click **New**.
5. Enter a unique name, type, and subtype for your Integration Procedure.
6. Enter a description for your Integration Procedure.
7. Save your changes. The Integration Procedure canvas opens.
8. Add the first Data Mapper Extract Action component:
    - To open the Elements panel, click **+**, select **Data Mapper Extract**, click ![Three dots](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/threedots_60.png), and select **Details**.
    - If you’re using the designer on a managed package, open the Available Components panel, and drag **Data Mapper Extract Action** to the Structure panel.
9. Enter DRExtractAddresses as the element name, and GetAddresses as the Data Mapper name.
10. Add the second Data Mapper Extract Action component below the first Data Mapper Extract Action component.
11. Enter DRExtractBirthdates as the element name, and GetBirthdates as the Data Mapper name.
12. Add a List Action component into the Structure panel below the second Data Mapper Extract Action component and configure it with these settings: <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d52984e269-option" id="d52984e273">Merge Lists Order</th>

            <td style="vertical-align:top;" headers="d52984e269-desc d52984e273">
              <ul>
                <li>
                  <kbd>DRExtractAddresses:contact</kbd>
                </li>

                <li>
                  <kbd>DRExtractBirthdates:contact</kbd>
                </li>

              </ul>

            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d52984e269-option" id="d52984e297">Merge Fields</th>

            <td style="vertical-align:top;" headers="d52984e269-desc d52984e297">
              <kbd>id</kbd>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d52984e269-option" id="d52984e309">Sort By</th>

            <td style="vertical-align:top;" headers="d52984e269-desc d52984e309">
              <ul>
                <li>
                  <kbd>lastName</kbd>
                </li>

                <li>
                  <kbd>firstName</kbd>
                </li>

              </ul>

            </td>

          </tr>
        </tbody></table>
13. Add a Response Action component into the Structure panel below other action components.
14. Enter ListAction1 in the Send JSON Path field, and contactMerge in the Send JSON Node field.
15. On the Preview tab, in the Input Parameters pane, click **Add Key-Value Pair**.
16. Enter id as the key and an Account Id from your org as the Value.
17. Click **Execute**.
    
    The output is similar to this example:
    
    ```
    {
      "contactMerge": [
        {
          "birthdate": "1975-10-03",
          "street": "300 Broadway",
          "state": "FL",
          "city": "Orlando",
          "lastName": "Jones",
          "id": "0036100001E5xrWAAR",
          "firstName": "Cathy"
        },
        {
          "birthdate": "1976-10-04",
          "street": "400 Washington Blvd",
          "state": "AZ",
          "city": "Phoenix",
          "lastName": "Jones",
          "id": "0036100001E5xrvAAB",
          "firstName": "Doug"
        },
        {
          "birthdate": "1973-10-01",
          "street": "100 Main Street",
          "state": "CA",
          "city": "San Francisco",
          "lastName": "Smith",
          "id": "0036100001E5xqnAAB",
          "firstName": "Albert"
        },
        {
          "birthdate": "1974-10-02",
          "street": "200 Second Street",
          "state": "OR",
          "city": "Portland",
          "lastName": "Smith",
          "id": "0036100001E5xr2AAB",
          "firstName": "Ben"
        }
      ]
    }
    ```

What’s next: [Create an Advanced List Merge Example](https://help.salesforce.com/s/articleView?id=xcloud.os_create_an_advanced_list_merge_example_53889.htm&release=264.0.0&type=5 "The next Integration Procedure is a modified version of the previous example. Instead of matching list items using Id fields, it uses the Advanced Merge feature to match first and last names.").