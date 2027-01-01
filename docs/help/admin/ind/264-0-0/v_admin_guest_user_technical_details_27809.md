---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2bbdd56741e9ed157d6a312f2d3dd6fbdcb5b4cf97960c402ed98151102c76ad
title: Guest User Technical Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_guest_user_technical_details_27809.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_guest_user_technical_details_27809.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48b5fa02b9d94f95f4f9769e05d3dfb0e81053dd732e989a1e51bbc60a629e39
description: To implement guest user support, review the security considerations and requirements for rule sharing and using the system mode.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Guest User Technical Details

To implement guest user support, review the security considerations and requirements for rule sharing and using the system mode.

## Provided Tools

Guest users have four available tools.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d124379e40">
              <p style="margin-bottom:0;">Tool</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d124379e46">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Tool" class="slds-cell-wrap" style="vertical-align:top;" headers="d124379e40 ">
              <p style="margin-bottom:0;">Create</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d124379e46 ">
              <p style="margin-bottom:0;">Guest users can create (but cannot own) records.
                Create access can be disabled for guest users.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Tool" class="slds-cell-wrap" style="vertical-align:top;" headers="d124379e40 ">
              <p style="margin-bottom:0;">Guest User Sharing Rules</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d124379e46 ">
              <p style="margin-bottom:0;">Sharing rules expose records solely on a Read-Only
                basis. They make some records Public Read again (used for Read
                access).</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Tool" class="slds-cell-wrap" style="vertical-align:top;" headers="d124379e40 ">
              <p style="margin-bottom:0;">System Mode</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d124379e46 ">
              <p>Apex running “without sharing” that is used for
                updates and deletes.</p>
              <ul>
                <li>
                  <p>Use System Mode with caution. You must use an
                    encrypted key to identify and access the record (usually an
                    encrypted record ID). See <a href="https://help.salesforce.com/s/articleView?id=sf.networks_guest_record_default_owner_best_practices.htm&amp;language=en_US" target="_blank">Best Practices and
                      Considerations for Using the Guest Record Default Owner</a>
                    in Salesforce Help.</p>
                </li>

                <li>
                  <p>Any Apex running in System Mode should be used
                    in a very specific case. To assess security, review and verify code
                    that runs with anything other than “with sharing” (even blank,
                    which is no sharing defined in the class).</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Tool" class="slds-cell-wrap" style="vertical-align:top;" headers="d124379e40 ">
              <p style="margin-bottom:0;">Encryption/Decryption</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d124379e46 ">
              <p>Vlocity provides an Apex class (called UserSecurity)
                that encrypts and decrypts IDs securely.</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-warning"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_important.png" alt="Important"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Important</span>
                    <p>Do NOT expose this Apex as an API. Do not expose it
                      to any front end or system.</p>
                    <p>Use the UserSecurity Apex class as described in
                      UserSecurity
                      Class. Review and check for security any code that calls
                      this Apex.</p>
                  </div>
                </div>
              </div>
            </td>

          </tr>
        </tbody>
      </table>

## Considerations

Use these following items to define your requirements and solutions for guest users.

> “The last thing we want to happen is to have customers rush into implementing any fix just to get the functionality back up and running, without placing some thought into the security implications of the solution.”

For guest user sharing rules, consider these security points:

- A guest user is anyone on the Internet who isn’t authenticated. Configuring sharing rules for a guest user grants record-read access to the entire external Web. If a user bypasses your site’s UI and can make requests against your org, your guest user sharing allows them to view records.
- Classify the data in your objects as sensitive or non-sensitive.
    
    - Sensitive data is any data about your company, customers, partners, industry secrets, or information that you wouldn’t want the public to see. Ask the question “Does my organization care if anyone in the world could see the data in this object?” If the answer is no, it can be classified as non-sensitive data. Otherwise, it’s sensitive data. Your sharing rules should NOT grant guest users access to objects with sensitive data.
    - Sensitive data includes records such as Person Accounts or Contacts holding customer PII, Accounts holding Partner info, custom objects representing medical claims, custom objects representing financial transactions, Leads being submitted and Opportunities created by a Sales/Marketing site, Orders being created by commerce use-cases.

For using Apex in System Mode, consider these points:

- Use System Mode with extreme caution. In System Mode, the code has access to everything in Salesforce. You must use an encrypted key to identify and access the record.
- CRUD is still available in System Mode, but organization-wide defaults (OWD) and sharing rules aren’t available.
- The best way available to secure System Mode execution is to only accept Encrypted IDs via specific setters and getters methods or APIs. You cannot rely on other fields because the code cannot distinguish if it was created by Guest User 1 or Guest User 2.
- If you have a large amount of data in an object, the sharing rule calculations can be long. Your decision might focus more on performance, where you leverage the Apex without sharing pattern to avoid long sharing calculations.
- Use Apex system mode if guest users need to update or delete records.
- Use system mode for guest users but not for authenticated users (inherit the sharing rule). Changing your code to system mode can affect the logic and security of authenticated users.

## High-Level Process

These diagrams are simplified examples of implementing secure APIs.

- For complex processes/APIs, security happens when your API only accepts encrypted ID from a guest user (and a user has no method available to generate encrypted ID at will).
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_important.png)
    
    Important
    
    The encryption and decryption are part of a process and not exposed directly to any client. So, it’s always a step inside “create account”, “update order”, “get cart details” and NEVER exposed as “encrypt ID” or "decrypt ID”. Otherwise, you just exposed a tool to bypass the encryption.
- The diagram assumes the same API is used for authenticated community users and guest users.
- Only the key/important input parameters used in the processing logic (e.g. which records will be CRUD) are required to be encrypted (e.g. Order ID, Account ID).
- The UserSecurity class Vlocity provides is shown in this process as an example and is required if your process is interacting with a Vlocity API (Vlocity APIs only encrypt using the UserSecurity class).
- The encrypted string can have a Map/JSON inside with all the required IDs if you need more than 1 ID to be secured (improve performance).
- Inputs that the user filled don’t need to be encrypted, such as name, address, and product ID.

![Read shared data and create data only process](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/guest_user_data_process_simple.png)

![Read sensitive data and CRUS data process](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/guest_user_data_process_complex.png)