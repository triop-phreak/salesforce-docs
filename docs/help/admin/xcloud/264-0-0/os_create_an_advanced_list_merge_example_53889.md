---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 00c004e9acfb15f7e3869d9ecea9273ad2bc75502bc2626d24433754a7bc786f
title: Create an Advanced List Merge Example
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_an_advanced_list_merge_example_53889.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_an_advanced_list_merge_example_53889.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: edd36c9b2586e55c29ae725962873ad7ac1be7ee2faefc3892ebff9cfc6db091
description: The next Integration Procedure is a modified version of the previous example. Instead of matching list items using Id fields, it uses the Advanced Merge feature to match first and last names.
release: "264"
---
# Create an Advanced List Merge Example

The next Integration Procedure is a modified version of the previous example. Instead of matching list items using Id fields, it uses the Advanced Merge feature to match first and last names.

If you're using the designer on a managed package, you can download a data pack of this example from [here](https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/3m000000nWq5/PuNUfnzX44lNfD2Lhbh9F6rSX1SCw_xHeM1Qdpe.zyI).

1. [Create a Basic List Merge Example](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_basic_list_merge_example_53711.htm&release=264.0.0&type=5 "In this example, the first Integration Procedure retrieves all Contacts with the same AccountId in two lists, one containing addresses, the other birthdates. It then merges the two lists into one.").
2. Clone the GetBirthdates Omnistudio Data Mapper and name it GetBirthdates2. On the Output tab, change the **Output JSON Path** values from `contact:firstName` to `contact:FN` and from `contact:lastName` to `contact:LN`.
3. In the Integration Procedure, in the DRExtractBirthdates component, change the **Data Mapper Interface** to `GetBirthdates2`.
4. In the Integration Procedure, in the List Action, check **Advanced Merge**, and add these rows to the Advanced Merge Map table:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d108329e96">
                  <p style="margin-bottom:0;">List Key</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d108329e102">
                  <p style="margin-bottom:0;">Matching Path</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d108329e108">
                  <p style="margin-bottom:0;">Matching Group</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="List Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d108329e96 ">
                  <p style="margin-bottom:0;">
                    <code>DRExtractAddresses:contact</code>
                  </p>
                </td>

                <td data-label="Matching Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d108329e102 ">
                  <p style="margin-bottom:0;">
                    <code>firstName</code>
                  </p>
                </td>

                <td data-label="Matching Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d108329e108 ">
                  <p style="margin-bottom:0;">
                    <code>1</code>
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="List Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d108329e96 ">
                  <p style="margin-bottom:0;">
                    <code>DRExtractBirthdates:contact</code>
                  </p>
                </td>

                <td data-label="Matching Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d108329e102 ">
                  <p style="margin-bottom:0;">
                    <code>FN</code>
                  </p>
                </td>

                <td data-label="Matching Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d108329e108 ">
                  <p style="margin-bottom:0;">
                    <code>1</code>
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="List Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d108329e96 ">
                  <p style="margin-bottom:0;">
                    <code>DRExtractAddresses:contact</code>
                  </p>
                </td>

                <td data-label="Matching Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d108329e102 ">
                  <p style="margin-bottom:0;">
                    <code>lastName</code>
                  </p>
                </td>

                <td data-label="Matching Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d108329e108 ">
                  <p style="margin-bottom:0;">
                    <code>2</code>
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="List Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d108329e96 ">
                  <p style="margin-bottom:0;">
                    <code>DRExtractBirthdates:contact</code>
                  </p>
                </td>

                <td data-label="Matching Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d108329e102 ">
                  <p style="margin-bottom:0;">
                    <code>LN</code>
                  </p>
                </td>

                <td data-label="Matching Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d108329e108 ">
                  <p style="margin-bottom:0;">
                    <code>2</code>
                  </p>
                </td>

              </tr>
            </tbody>
          </table>
5. On the Preview tab, click **Execute**. The output is similar to this example:
    
    ```
    {
      "contactMerge": [
        {
          "LN": "Jones",
          "FN": "Cathy",
          "birthdate": "1975-10-03",
          "street": "300 Broadway",
          "state": "FL",
          "city": "Orlando",
          "lastName": "Jones",
          "id": "0036100001E5xrWAAR",
          "firstName": "Cathy"
        },
        {
          "LN": "Jones",
          "FN": "Doug",
          "birthdate": "1976-10-04",
          "street": "400 Washington Blvd",
          "state": "AZ",
          "city": "Phoenix",
          "lastName": "Jones",
          "id": "0036100001E5xrvAAB",
          "firstName": "Doug"
        },
        {
          "LN": "Smith",
          "FN": "Albert",
          "birthdate": "1973-10-01",
          "street": "100 Main Street",
          "state": "CA",
          "city": "San Francisco",
          "lastName": "Smith",
          "id": "0036100001E5xqnAAB",
          "firstName": "Albert"
        },
        {
          "LN": "Smith",
          "FN": "Ben",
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

What’s next: [Create a List Merge Example with Dynamic Output Fields](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_list_merge_example_with_dynamic_output_fields_53990.htm&release=264.0.0&type=5 "The final Integration Procedure is a modified version of the previous example. It uses Dynamic Output Fields to eliminate the duplicate FN and LN JSON nodes from the output.").