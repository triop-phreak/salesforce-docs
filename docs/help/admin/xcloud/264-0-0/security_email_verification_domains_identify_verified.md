---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 43a029c5ec25540b7307d7aebdc391ae0984674a7ff7c16676d3b7c977e477cf
title: Get a List of Your Verified Email-Sending Domains
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_email_verification_domains_identify_verified.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_domains_identify_verified.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 751ef1483bb14d65f58d7c77d202133085b45f1f72ea030fc3cc84b5f8f377fc
description: To identify your verified email-sending domains, use Salesforce Object Query Language (SOQL) and Tooling API. Query your DomainKeys Identified Mail (DKIM) keys and your authorized email domains.
products:
  - Security
release: "264"
---
# Get a List of Your Verified Email-Sending Domains

To identify your verified email-sending domains, use Salesforce Object Query Language (SOQL) and Tooling API. Query your DomainKeys Identified Mail (DKIM) keys and your authorized email domains.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d34660e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34660e38 ">To use the Developer Console:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34660e38 ">API Enabled AND View All Data</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34660e38 ">To use Query Editor and run SOQL on the Query Editor tab:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34660e38 ">API Enabled</td>

          </tr>
        </tbody>
      </table>

Follow these steps to find the verified email-sending domains in your org.

To get a list of the domains used recently to send email from your org, see [Identify Your Email-Sending Domains](https://help.salesforce.com/s/articleView?id=xcloud.security_email_domains_identify.htm&release=264.0.0&type=5 "Use the User Email Domains page in Setup and email logs to identify the email domains used to send email from Salesforce. List the email domains used in your active users' email addresses and return email addresses on the User Email Domains page in Setup. Then check your email logs for domains used to send system-generated email."). To check whether Salesforce can send email from a specific domain, see [Check the Verification Status of an Email-Sending Domain](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_check.htm&release=264.0.0&type=5 "Salesforce requires both domain-level and user-level verification to send email. View the verification status of a domain that you own on the Deliverability Setup page.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note These instructions run two queries with the Developer Console, but that’s not the only viable method to run the queries. Another common method is to use Postman to run a REST API query. See [Connect Postman to Salesforce API Quick Guide](https://trailhead.salesforce.com/content/learn/projects/quick-start-connect-postman-to-salesforce) and [Use REST API](https://trailhead.salesforce.com/content/learn/modules/api_basics/api_basics_rest) on Trailhead. Or work with your Salesforce developer to run these queries.

## Identify Unsent Email Due to an Unverified Domain

To identify email delivery that fails due to an unverified domain, review your email logs.

1. From the **Email Log Files** page in **Setup**, filter for log entries with a Mail Event of P - `Permanent Failure`.
2. Look for the Delivery Status Notification `550 5.7.1 Delivery not authorized, message discarded`.

For more information on email logs, see [Email Logs](https://help.salesforce.com/s/articleView?id=sales.emailadmin_monitor_emails_sent_from_salesforce.htm&type=5&language=en_US).

## Access the Query Editor in the Developer Console

Use the Query Editor in the Developer Console to run SOQL and Tooling API queries.

If you're new to the Developer Console, see [Developer Console Basics](https://trailhead.salesforce.com/content/learn/modules/developer_console) in Trailhead, or work with your Salesforce developer to run these queries.

1. Open the Developer Console.
    - In Lightning Experience: Click the quick access menu (![Gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/setup_gear.png)), and then click **Developer Console**.
    - In Salesforce Classic: Click Your Name, then click **Developer Console**.
2. Click the **Query Editor** tab.
    
    ![Developer Console with the Query Editor tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/email/developer_console_query_editor.png)

## Query DKIM Keys

To review your DKIM key configurations, query the `EmailDomainKey` object via standard SOQL.

1. Access the Query Editor in the Developer Console.
2. Paste your SOQL query in the Query Editor.
    
    Here are example SOQL queries for `EmailDomainKey`. For the full list of fields for this object, see [Email Domain Key](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_emaildomainkey.htm) in Object Reference for the Salesforce Platform.
    
    List all DKIM keys, including their status.
    
    ```
    SELECT Id, Domain, Selector, IsActive, TxtRecordsPublishState
    FROM EmailDomainKey
    ORDER BY Domain
    ```
    
    List only active DKIM keys.
    
    ```
    SELECT Id, Domain, Selector, IsActive, TxtRecordsPublishState
    FROM EmailDomainKey
    WHERE IsActive = true
    ORDER BY Domain
    ```
    
    List only inactive DKIM keys.
    
    ```
    SELECT Id, Domain, Selector, IsActive, TxtRecordsPublishState, CreatedDate
    FROM EmailDomainKey
    WHERE IsActive = false
    ORDER BY Domain
    ```
3. Click **Execute**.
4. Review the results in the results table.
    
    Here’s an example output of running the query to list all DKIM keys.
    
    ![Query results](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/email/developer_console_query_dkim.png)

## Query Authorized Email Domains

The `AuthorizedEmailDomain` Tooling API object tracks the email domains in the Authorized Email Domain list in Setup. Query this object via Tooling API, not standard SOQL.

1. Access the Query Editor in the Developer Console.
2. Next to the Execute button, select **Use Tooling API**.
3. Paste your query in the Query Editor.
    
    Here are example Tooling API queries for `AuthorizedEmailDomain`. For the full list of fields for this Tooling API object, see [AuthorizedEmailDomain](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_authorizedemaildomain.htm) in Tooling API Developer Guide.
    
    List all authorized email domains.
    
    ```
    SELECT Id, DomainName, IsDomainOwnershipVerified, IsEmailVerificationRequired, CreatedDate, CreatedById
    FROM AuthorizedEmailDomain
    ORDER BY DomainName
    ```
    
    List only authorized email domains that are verified.
    
    ```
    SELECT Id, DomainName, IsDomainOwnershipVerified, IsEmailVerificationRequired, CreatedDate, CreatedById
    FROM AuthorizedEmailDomain
    WHERE IsDomainOwnershipVerified = true
    ```
    
    List only authorized email domains that are unverified.
    
    ```
    SELECT Id, DomainName, IsDomainOwnershipVerified, IsEmailVerificationRequired, CreatedDate, CreatedById
    FROM AuthorizedEmailDomain
    WHERE IsDomainOwnershipVerified = false
    ```
4. Click **Execute**.
    
    Here’s an example output of running the query to list all authorized email domains. “Use Tooling API” is selected.
    
    ![Query results](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/email/developer_console_query_auth_domains.png)

## Interpret Your Query Results

Use your query results to identify verified domains and act on incomplete or outdated domain configurations.

To get a list of all verified domains, combine the query results for active DKIM keys and for authorized email domains that are verified.

To identify email-sending domains for which setup is incomplete, combine the query results for inactive DKIM keys and for authorized email domains that are unverified.

1. For each query, copy the query results from the Developer Console.
    
    There’s no export option in the Developer Console. If your query returns a large number of domains, use this method to extract the results or use REST API.
    
    1. Right-click on any record in the results grid, and then select **Inspect**.
    2. Find the `<table>` or the `<div>` tag that contains `grid-table`.
        
        The CTRL+F (Windows) and CMD+F (Mac) shortcuts open the find dialog.
    3. Right-click that element and select **Copy**, then select **Copy Element**.
2. For each query, paste the results into a file of your choice.
    1. To paste the results into an Excel spreadsheet, right-click a cell, select **Paste Special**, and select **Unicode Text**.
    2. If you don’t have Excel, paste the HTML table into a file and convert it to another format. AI tools can help you perform that conversion.
3. For each file, manually add the column headings.
    
    The column headings aren’t included in the copied data.
4. Combine or compare the data.
    
    The domain is in the `EmailDomainKey` object Domain field and in the `AuthorizedEmailDomain` Tooling API DomainName field.

To send email from an unverified domain, activate the DKIM key, set up an active DKIM key, or verify the authorized email domain. See [Create a DKIM Key](https://help.salesforce.com/s/articleView?id=xcloud.emailadmin_create_secure_dkim.htm&release=264.0.0&type=5 "DomainKeys Identified Mail (DKIM) is a security standard that attaches a digital signature to your emails to prove that they came from you. With this signature, the receiving server can verify that the message content wasn’t altered or faked during transit. DKIM builds trust with email providers, so your messages are more likely to land in the inbox instead of the spam folder. An active DKIM key verifies your domain ownership so that Salesforce can send email for your users.") and [Set Up an Authorized Email Domain](https://help.salesforce.com/s/articleView?id=xcloud.security_email_auth_domain_setup.htm&release=264.0.0&type=5 "Add and verify an authorized email domain, then configure address verification requirements or prepare the domain for copying to sandboxes. For example, if your users’ email addresses are in the format name@example.com, set up an authorized email domain for example.com.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note Because a DKIM key improves the deliverability of your emails, Salesforce recommends DKIM keys over authorized email domains whenever possible.

#### See Also

- [Enable Salesforce to Send Email](https://help.salesforce.com/s/articleView?id=xcloud.security_user_email_verification.htm&release=264.0.0&type=5 "Before Salesforce can send email on behalf of your users, domain-level and user-level verification is required. Salesforce admins verify the domains that you own, and users verify their email and return email addresses.")
- [Check the Verification Status of an Email-Sending Domain](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_check.htm&release=264.0.0&type=5 "Salesforce requires both domain-level and user-level verification to send email. View the verification status of a domain that you own on the Deliverability Setup page.")