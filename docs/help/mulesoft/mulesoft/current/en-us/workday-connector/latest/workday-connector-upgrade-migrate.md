---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ea3282fa1f481eeecd6c5824f90f505de4f081bdc8c5a019f0e35da8c5a0b715
title: Upgrading and Migrating Workday Connector to 17.x
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/workday-connector/latest/workday-connector-upgrade-migrate.md
canonical_url: https://docs.mulesoft.com/workday-connector/latest/workday-connector-upgrade-migrate
source_site: docs.mulesoft.com
content_type: documentation
content_hash: aaf6336c233096c6038eb5cf9337006f8707a1282ee1f9f1a45e812cb1e36a20
description: MuleSoft Documentation Site
products:
  - Workday Connector
release: "17.0"
latest: true
---
---
product: Workday Connector
version: 17.0
is-latest-version: true
---

# Upgrading and Migrating Workday Connector to 17.x

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Upgrade Anypoint Connector for Workday (Workday Connector) from version 16.x to version 17.x.

## Supported Upgrade Paths

<table><colgroup><col> <col></colgroup><thead><tr><th>From Version</th><th>To Version</th></tr></thead><tbody><tr><td><div><div><p>16.x</p></div></div></td><td><div><div><p>17.x</p></div></div></td></tr></tbody></table>

## Changes in This Release

### 17.0

- This connector is now compatible with Java 17 only.

- The connector now uses Workday API v47.0 instead of v46.0. Workday removes three operation choices
  from the **Financial Management** and **Compensation** services. Service-specific connector
  operations remain available. Review the required migrations in
  [Removed Workday Operations](#removed-workday-operations). Workday-deprecated operation choices
  remain available. See [Workday-Deprecated Operations](#deprecated-workday-operations) when
  planning replacements. For more information, see
  [**Financial Management**](https://docs.mulesoft.com/workday-connector/latest/workday-reference#financialManagement) and
  [**Compensation**](https://docs.mulesoft.com/workday-connector/latest/workday-reference#compensation).

- Workday API v47.0 adds 51 operation choices across 15 existing service components. Select the
  service component and choose the API operation in its **Operation** field. These choices aren’t
  new dedicated connector components. See [Added Workday Operations](#added-workday-operations) for
  the complete list and links to the service reference sections.

- The SOAP engine is upgraded to version 3.0.3. Test SOAP requests, response mappings, and
  authentication before deploying to production.

- Timeout unit XML attributes are renamed: `responseTimeoutUnit` is now `responseTimeoutTimeUnit`,
  `connectionTimeoutUnit` is now `connectionTimeoutTimeUnit`, and `connectionIdleTimeoutUnit` is now
  `connectionIdleTimeoutTimeUnit`. The **Response Timeout** default remains 60 seconds, and the
  **Connection Timeout** and **Connection Idle Timeout** defaults remain 30 seconds. For migration
  steps, see [Configuration Migration](#configuration-migration). For more information, see
  [Configuration](https://docs.mulesoft.com/workday-connector/latest/workday-reference#config) and
  [Workday Basic Authentication Connection Type](https://docs.mulesoft.com/workday-connector/latest/workday-reference#config_basic-authentication-api).

- The **Signature Algorithm** for X.509 authentication now supports only `RSA_SHA256`, which
  replaces the previous `RSA_SHA1` default. Custom SOAP headers are now sent and included in the
  signed envelope. The header input must have a `headers` root element. For more information, see
  [X.509 Authentication Connection Type](https://docs.mulesoft.com/workday-connector/latest/workday-reference#config_x509-authentication).

- The OAuth **State** field is now labeled **OAuth State**. The X.509 **Type**, **Password**, and
  **Alias** fields are now labeled **Key Store Type**, **Key Store Password**, and **Key Alias**.
  Their XML attribute names are unchanged. For more information, see
  [Workday OAuth Code Authentication Connection Type](https://docs.mulesoft.com/workday-connector/latest/workday-reference#Config_WorkdayOauthAuthentication)
  and [X.509 Authentication Connection Type](https://docs.mulesoft.com/workday-connector/latest/workday-reference#config_x509-authentication).

- **Host name** now accepts only a hostname with an optional port. Values containing a URL scheme,
  user information, path, query, fragment, or spaces are rejected. Tenant names are URL-encoded in
  service addresses, and user and tenant values are XML-escaped in SOAP requests. For more
  information, see
  [Workday Basic Authentication Connection Type](https://docs.mulesoft.com/workday-connector/latest/workday-reference#config_basic-authentication-api),
  [Workday OAuth Code Authentication Connection Type](https://docs.mulesoft.com/workday-connector/latest/workday-reference#Config_WorkdayOauthAuthentication),
  and [X.509 Authentication Connection Type](https://docs.mulesoft.com/workday-connector/latest/workday-reference#config_x509-authentication).

- **Content** and **Headers** for SOAP operations now use the Any type, instead of Binary.
  Operations also expose **Encoding** to override the configuration encoding and **Error Mappings**
  to map connector errors. For more information, see the
  [Workday Connector Reference](https://docs.mulesoft.com/workday-connector/latest/workday-reference) and
  [Error Mapping](https://docs.mulesoft.com/workday-connector/latest/workday-reference#ErrorMapping).

- Authentication faults on Basic and X.509 connections now raise `WORKDAY:UNAUTHORIZED`.
  Authorization and invalid-ID validation faults can raise `WORKDAY:INSUFFICIENT_PRIVILEGES` and
  `WORKDAY:NOT_FOUND`. Transport failures raise `WORKDAY:CONNECTIVITY`, and request timeouts raise
  `WORKDAY:TIMEOUT`. Review error handlers and reconnection behavior in
  [Understand Commonly Thrown Exceptions](https://docs.mulesoft.com/workday-connector/latest/workday-connector-troubleshoot#understand-commonly-thrown-exceptions).

- The new `WORKDAY:SERVICE_UNAVAILABLE` error is a child of `WORKDAY:CONNECTIVITY`. HTTP 429 and 503
  responses map to this error internally and can surface as `WORKDAY:CONNECTIVITY` after runtime
  retries. For more information, see
  [Understand Commonly Thrown Exceptions](https://docs.mulesoft.com/workday-connector/latest/workday-connector-troubleshoot#understand-commonly-thrown-exceptions).

- **Object Type** on the **On Modified Objects** source is now an enumeration instead of a string.
  The supported object types are unchanged. For more information, see
  [**On Modified Objects**](https://docs.mulesoft.com/workday-connector/latest/workday-reference#modified-objects-listener).

- **Watermark Enabled** on the **On Modified Objects** source now defaults to `true`. After a
  restart, a stored watermark takes precedence over **Updated From**. Watermarks now represent the
  end of the polling window instead of the time a record was emitted. For more information, see
  [**On Modified Objects**](https://docs.mulesoft.com/workday-connector/latest/workday-reference#modified-objects-listener).

- The **On Modified Objects** source now uses the same time bounds for every page in a poll. With
  watermarks enabled, a window limited by `maxItemsPerPoll` is fetched again on subsequent polls so
  Mule can filter previously emitted records. Invalid **Updated From** or **Time Zone** values now
  fail at source startup with `WORKDAY:VALIDATION_ERROR`. Review replay and restart considerations
  in [Polling Migration](#polling-migration). For more information, see
  [**On Modified Objects**](https://docs.mulesoft.com/workday-connector/latest/workday-reference#modified-objects-listener).

- The `SoapAttributes` class moves from `com.mulesoft.connector.workday.extension.api` to
  `com.mulesoft.connector.workday.extension.api.attributes`. The class is now immutable and adds
  **Status Code** and **Reason Phrase**. Algorithm and keystore parameter classes move to
  `com.mulesoft.connector.workday.extension.api.parameter`. Update custom Java imports and DataWeave
  references. For more information, see [SOAP Attributes](https://docs.mulesoft.com/workday-connector/latest/workday-reference#SoapAttributes).

- **Transport Headers** in SOAP response attributes now preserve case-insensitive header lookup. For
  more information, see [SOAP Attributes](https://docs.mulesoft.com/workday-connector/latest/workday-reference#SoapAttributes).

- SOAP debug logging now redacts password, binary security token, and signature values. Other
  payload data and custom headers can still contain sensitive information. Enable debug logging only
  when necessary and restrict access to the logs.

- The connector no longer depends on the REST SDK commons library.

- These libraries are updated:

  - The `jackson-core` and `jackson-databind` libraries now use version 3.2.4 and the
    `tools.jackson.core` group. The `jackson-annotations` dependency remains on the 2.x line.

  - The `asm` library is upgraded to version 9.11.1.

  - The `commons-collections4` library is upgraded to version 4.6.0.

  - The `guava` library is upgraded to version 33.8.0-jre.

  - The `commons-lang3` library is upgraded to version 3.21.0.

  - The connector now uses the `commons-text` library version 1.15.0.

  - The `mule-wsdl-parser` library is upgraded to version 1.4.14.

## Requirements

Ensure your system meets these requirements before upgrading:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime</p></td><td><p>4.9.0 and later</p></td></tr><tr><td><p>Workday API</p></td><td><p>v47.0</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>17</p></td></tr></tbody></table>

X.509 authentication isn’t supported in FIPS mode.

## Upgrade Prerequisites

Before you upgrade:

1.  Back up your application, configuration, mappings, and source object stores.

2.  Upgrade the application’s Mule runtime to 4.9.0 or later and use Java 17.

3.  Inventory the Workday service operations and source configurations in your flows, including
    operation names supplied dynamically through properties or expressions.

4.  Review the removed Workday operations, timeout XML attributes, X.509 signing algorithm, custom
    Java references, error handlers, and polling behavior described in this guide.

5.  Confirm that your Workday integration user has the required domain-security permissions for the
    v47 replacement operations.

## Added Workday Operations

Workday API v47.0 adds these 51 operation choices. In Studio, add the corresponding Workday service
component to your flow and select the API operation in its **Operation** field. For example, select
**Resource Management** to use `Get_Project_Notes`. Refresh metadata to obtain the v47 request and
response structures.

<table><colgroup><col> <col></colgroup><thead><tr><th>Service Component</th><th>Added API Operations</th></tr></thead><tbody><tr><td><div><div><p><a href="https://docs.mulesoft.com/workday-connector/latest/workday-reference#admissions"><strong>Admissions</strong></a></p></div></div></td><td><div><div><ul><li><p><code>Bulk_Import_Put_Student_Application_Change_Published_Admissions_Decision_Details</code></p></li><li><p><code>Put_Student_Application_Change_Published_Admissions_Decision_Details</code></p></li></ul></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/workday-connector/latest/workday-reference#cashManagement"><strong>Cash Management</strong></a></p></div></div></td><td><div><div><ul><li><p><code>Get_Bank_Connectivity_Reference_Data_Mappings</code></p></li><li><p><code>Get_Normalized_Balances</code></p></li><li><p><code>Put_Bank_Connectivity_Reference_Data_Mapping</code></p></li><li><p><code>Put_Normalized_Balance</code></p></li></ul></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/workday-connector/latest/workday-reference#compensation"><strong>Compensation</strong></a></p></div></div></td><td><div><div><ul><li><p><code>Correct_Compensation_Change</code></p></li></ul></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/workday-connector/latest/workday-reference#financialAid"><strong>Financial Aid</strong></a></p></div></div></td><td><div><div><ul><li><p><code>Get_COD_Loan_Limit_Exception_for_Financial_Aid_Period_Records</code></p></li><li><p><code>Import_COD_Loan_Limit_Exception</code></p></li></ul></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/workday-connector/latest/workday-reference#financialManagement"><strong>Financial Management</strong></a></p></div></div></td><td><div><div><ul><li><p><code>Get_Cost_and_Profitability_Condition_Rules</code></p></li><li><p><code>Get_Cost_and_Profitability_Group_Sets</code></p></li><li><p><code>Get_Cost_and_Profitability_Model_Definitions</code></p></li><li><p><code>Get_Cost_and_Profitability_Rules</code></p></li><li><p><code>Put_Cost_and_Profitability_Condition_Rule</code></p></li><li><p><code>Put_Cost_and_Profitability_Group_Set</code></p></li><li><p><code>Put_Cost_and_Profitability_Model_Definition</code></p></li><li><p><code>Put_Cost_and_Profitability_Rule</code></p></li><li><p><code>Submit_Tax_Declaration_Run</code></p></li></ul></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/workday-connector/latest/workday-reference#integrations"><strong>Integrations</strong></a></p></div></div></td><td><div><div><ul><li><p><code>Get_Custom_Sequence_Generator_Locales</code></p></li><li><p><code>Put_Custom_Sequence_Generator_Locale</code></p></li></ul></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/workday-connector/latest/workday-reference#payroll"><strong>Payroll</strong></a></p></div></div></td><td><div><div><ul><li><p><code>Get_Payroll_Election_Worker_Data</code></p></li><li><p><code>Put_Payroll_Election_Worker_Data</code></p></li></ul></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/workday-connector/latest/workday-reference#recruiting"><strong>Recruiting</strong></a></p></div></div></td><td><div><div><ul><li><p><code>Get_Recruiting_Document_Category_Groups</code></p></li><li><p><code>Put_Recruiting_Document_Category_Group</code></p></li></ul></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/workday-connector/latest/workday-reference#resourceManagement"><strong>Resource Management</strong></a></p></div></div></td><td><div><div><ul><li><p><code>Assign_Capital_Project_Transaction</code></p></li><li><p><code>Capitalize_Project_Asset</code></p></li><li><p><code>Get_Capital_Project_Transactions</code></p></li><li><p><code>Get_Company_Expenses_Options</code></p></li><li><p><code>Get_Project_Assets_for_Capitalization</code></p></li><li><p><code>Get_Project_Notes</code></p></li><li><p><code>Get_Project_Resource_Assignments</code></p></li><li><p><code>Get_Project_Resource_Requests</code></p></li><li><p><code>Get_Resource_Notes</code></p></li><li><p><code>Get_Supplier_Contract_CLM_Assignment_Rules</code></p></li><li><p><code>Put_Company_Expenses_Options</code></p></li><li><p><code>Put_Project_Note</code></p></li><li><p><code>Put_Resource_Note</code></p></li><li><p><code>Put_Supplier_Contract_CLM_Assignment_Rule</code></p></li><li><p><code>Submit_Project_Resource_Assignment</code></p></li><li><p><code>Submit_Project_Resource_Request</code></p></li></ul></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/workday-connector/latest/workday-reference#revenueManagement"><strong>Revenue Management</strong></a></p></div></div></td><td><div><div><ul><li><p><code>Get_Customer_Invoice_Narrative_Templates</code></p></li><li><p><code>Put_Customer_Invoice_Document_Attachment</code></p></li><li><p><code>Put_Customer_Invoice_Narrative_Template</code></p></li><li><p><code>Submit_Full_Credit_Adjustment_for_Contract-Based_Customer_Invoice</code></p></li></ul></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/workday-connector/latest/workday-reference#scheduling"><strong>Scheduling</strong></a></p></div></div></td><td><div><div><ul><li><p><code>Get_Maintain_Scheduling_Settings_Template</code></p></li><li><p><code>Put_Maintain_Scheduling_Settings_Template</code></p></li></ul></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/workday-connector/latest/workday-reference#staffing"><strong>Staffing</strong></a></p></div></div></td><td><div><div><ul><li><p><code>Correct_Organization_Assignments</code></p></li></ul></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/workday-connector/latest/workday-reference#studentRecords"><strong>Student Records</strong></a></p></div></div></td><td><div><div><ul><li><p><code>Submit_Academic_Period_Record_Override_for_Registration</code></p></li></ul></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/workday-connector/latest/workday-reference#talent"><strong>Talent</strong></a></p></div></div></td><td><div><div><ul><li><p><code>Get_Company-Defined_Career_Paths</code></p></li><li><p><code>Put_Company-Defined_Career_Path</code></p></li></ul></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/workday-connector/latest/workday-reference#timeTracking"><strong>Time Tracking</strong></a></p></div></div></td><td><div><div><ul><li><p><code>Put_Time_Attendance_Points</code></p></li></ul></div></div></td></tr></tbody></table>

## Removed Workday Operations

Workday API v47.0 removes these operation choices. The **Financial Management** and **Compensation**
connector components remain available.

Search your application XML, deployment properties, and shared configuration for the removed names.
Also review operation names selected dynamically through expressions. Flows using these removed
choices can’t resolve or invoke them after upgrading.

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Service</th><th>Removed Operation</th><th>Migration</th></tr></thead><tbody><tr><td><div><div><p>Financial Management</p></div></div></td><td><div><div><p><code>Get_Receivables_Overpayment_Reasons</code></p></div></div></td><td><div><div><p>Use <code>Get_Receivables_Reasons</code>. Review filtering because the replacement also returns on-account, write-off, collection, and dispute reasons.</p></div></div></td></tr><tr><td><div><div><p>Financial Management</p></div></div></td><td><div><div><p><code>Put_Receivables_Overpayment_Reason</code></p></div></div></td><td><div><div><p>Use <code>Put_Receivables_Reason</code>. Update request and response mappings to use the <code>Receivables_Reason_*</code> structures and provide <code>Receivables_Reason_Type_Reference</code> as required by the v47 schema.</p></div></div></td></tr><tr><td><div><div><p>Compensation</p></div></div></td><td><div><div><p><code>Retrieve_Severance_Worksheet</code></p></div></div></td><td><div><div><p>No confirmed equivalent replacement exists. Consult your Workday administrator or Workday support before redesigning the integration.</p></div></div></td></tr></tbody></table>

For example, change the **Operation** field on **Financial Management**:

```xml
<!-- Before: removed from Workday API v47.0 -->
<workday:financial-management config-ref="Workday_Config"
    operation="Get_Receivables_Overpayment_Reasons" />

<!-- After: review the request and response mappings against v47 metadata -->
<workday:financial-management config-ref="Workday_Config"
    operation="Get_Receivables_Reasons" />
```

Use your application’s existing configuration reference and regenerate metadata for the replacement
operation. An operation-name change alone isn’t sufficient for `Put_Receivables_Reason`.

`Create_Severance_Worksheet` starts a business process. It doesn’t retrieve an existing worksheet
and isn’t an equivalent replacement for `Retrieve_Severance_Worksheet`.

## Workday-Deprecated Operations

These operation choices remain available in v47.0, but Workday marks them as deprecated. These
deprecations also exist in the packaged v46.0 contracts and aren’t new removals in connector 17.0.
Avoid them for new integrations when a supported alternative is available, and plan replacements
before a future Workday API version removes them.

<table><colgroup><col> <col></colgroup><thead><tr><th>Service Component</th><th>Deprecated API Operations</th></tr></thead><tbody><tr><td><div><div><p><a href="https://docs.mulesoft.com/workday-connector/latest/workday-reference#benefitsAdministration"><strong>Benefits Administration</strong></a></p></div></div></td><td><div><div><ul><li><p><code>Get_Employee_Defined_Contribution_Elections</code></p></li><li><p><code>Put_Dependent</code></p></li><li><p><code>Put_Employee_Defined_Contribution_Elections</code></p></li></ul></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/workday-connector/latest/workday-reference#financialAid"><strong>Financial Aid</strong></a></p></div></div></td><td><div><div><ul><li><p><code>Put_COD_Attendance_Dates</code></p></li></ul></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/workday-connector/latest/workday-reference#financialManagement"><strong>Financial Management</strong></a></p></div></div></td><td><div><div><ul><li><p><code>Get_Company_Ownership_Details</code></p></li><li><p><code>Put_Company_Ownership_Detail</code></p></li></ul></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/workday-connector/latest/workday-reference#humanResources"><strong>Human Resources</strong></a></p></div></div></td><td><div><div><ul><li><p><code>Find_Business_Site</code></p></li><li><p><code>Get_Business_Site</code></p></li><li><p><code>Put_Dependent</code></p></li><li><p><code>Update_Contingent_Worker_Personal_Info</code></p></li><li><p><code>Update_Employee_Personal_Info</code></p></li></ul></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/workday-connector/latest/workday-reference#payrollInterface"><strong>Payroll Interface</strong></a></p></div></div></td><td><div><div><ul><li><p><code>Put_Batch</code></p></li></ul></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/workday-connector/latest/workday-reference#professionalServicesAutomation"><strong>Professional Services Automation</strong></a></p></div></div></td><td><div><div><ul><li><p><code>Add_Update_Expense_Report</code></p></li></ul></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/workday-connector/latest/workday-reference#resourceManagement"><strong>Resource Management</strong></a></p></div></div></td><td><div><div><ul><li><p><code>Get_PO_for_PO_Issue_Outbound</code></p></li><li><p><code>Get_Supplier_Order_Contracts</code></p></li><li><p><code>Put_Card_Holder_Listing_File</code></p></li><li><p><code>Put_Expense_Credit_Card</code></p></li><li><p><code>Put_Expense_Credit_Card_Transaction</code></p></li><li><p><code>Put_Expense_Credit_Card_Transaction_File</code></p></li><li><p><code>Put_Supplier</code></p></li><li><p><code>Submit_Supplier_Order_Contract</code></p></li></ul></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/workday-connector/latest/workday-reference#revenueManagement"><strong>Revenue Management</strong></a></p></div></div></td><td><div><div><ul><li><p><code>Get_Customer_Refunds</code></p></li><li><p><code>Submit_Customer_Refund</code></p></li></ul></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/workday-connector/latest/workday-reference#staffing"><strong>Staffing</strong></a></p></div></div></td><td><div><div><ul><li><p><code>Assign_Organization_Roles</code></p></li><li><p><code>Put_Dependent</code></p></li></ul></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/workday-connector/latest/workday-reference#studentRecords"><strong>Student Records</strong></a></p></div></div></td><td><div><div><ul><li><p><code>Get_Course_Offering_Sets</code></p></li></ul></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/workday-connector/latest/workday-reference#workforcePlanning"><strong>Workforce Planning</strong></a></p></div></div></td><td><div><div><ul><li><p><code>Get_Headcount_Plan_Structures__Do_Not_Use_</code></p></li><li><p><code>Get_Headcount_Plan_Templates__Do_Not_Use_</code></p></li><li><p><code>Maintain_Headcount_Plan</code></p></li><li><p><code>Put_Headcount_Plan_Structure__Do_Not_Use_</code></p></li><li><p><code>Put_Headcount_Plan_Template__Do_Not_Use_</code></p></li></ul></div></div></td></tr></tbody></table>

Don’t select Workforce Planning operation choices containing `__Do_Not_Use_` for new development.
Existing integrations should be reviewed with your Workday administrator for a supported
replacement.

The packaged `Interview_Feedback__Do_Not_Use_` WSDL isn’t exposed as a connector service and isn’t a
new service in 17.0. Use [**Recruiting**](https://docs.mulesoft.com/workday-connector/latest/workday-reference#recruiting) for
`Get_Interview_Feedbacks` and `Put_Interview_Feedback`, as directed by Workday.

For API details and retirement notices, see the
[Workday v47.0 service directory](https://community.workday.com/sites/default/files/file-hosting/productionapi/versions/v47.0/index.html).

## Configuration Migration

Replace the old timeout unit attributes wherever they’re configured. For example:

```xml
<workday:config name="Workday_Config"
    responseTimeout="60" responseTimeoutTimeUnit="SECONDS">
    <workday:basic-authentication-api-connection
        hostName="${workday.host}" tenantName="${workday.tenant}"
        userName="${workday.username}" password="${workday.password}"
        connectionTimeout="30" connectionTimeoutTimeUnit="SECONDS"
        connectionIdleTimeout="30" connectionIdleTimeoutTimeUnit="SECONDS" />
</workday:config>
```

Don’t rename `timeUnit` on a scheduling strategy. Timeout duration values and Studio display labels
are unchanged.

For X.509 connections, replace `signatureAlgorithm="RSA_SHA1"` with
`signatureAlgorithm="RSA_SHA256"` and verify that the tenant accepts the signed request. Test custom
SOAP headers because they’re now included in the signature.

Update custom code that imports `SoapAttributes`, `C14nAlgorithm`, `DigestAlgorithm`,
`KeyStoreType`, or `SignatureAlgorithm` from their previous packages. Replace mutation of
`SoapAttributes` with construction of a new attributes object.

## Polling Migration

With **Watermark Enabled** set to `true`, the source resumes at its stored polling-window end after
a restart, even if **Updated From** is configured. Without **Updated From** or a stored watermark,
polling starts 15 seconds before source startup.

To replay records, stop the source, back up and clear its object store, and set **Updated From** to
the required earlier time before restarting. Disabling watermarks ignores the stored watermark, but
also disables recovery of records beyond `maxItemsPerPoll`.

**Updated From** accepts a date and time with seconds and an optional fraction of up to nine digits,
such as `2026-11-06T09:00:00` or `2026-11-06T09:00:00.123`. Don’t include an offset. The
configuration’s **Time Zone** supplies the offset.

Review these considerations:

- `maxItemsPerPoll` limits emitted records, not the number of HTTP requests or records fetched.

- With watermarks enabled, a limit-hit window is fetched again with the same bounds on subsequent
  polls, and Mule filters already emitted records.

- A restart during that repeated window can resume at the stored window end and skip records that
  weren’t emitted. Don’t rely on this behavior for exactly-once delivery across restarts.

- A stored 16.x emission-time watermark can be later than the previous polling-window end. If
  recovery is required, clear the store and choose an earlier **Updated From** value. Make
  downstream processing tolerate duplicates when replaying.

## Upgrade Steps

1.  In Studio, open the existing Mule project.

2.  In the **Mule Palette** view, click **Search in Exchange**.

3.  In **Add Dependencies to Project**, search for `Workday`.

4.  Select **Workday Connector - Mule 4**, click **Add**, and click **Finish**.

5.  Verify that the `com.mulesoft.connectors:mule-workday-connector` dependency in `pom.xml` uses
    version `17.0.0`.

6.  Apply the configuration, operation, mapping, error-handling, and source changes described in
    this guide.

## Verify the Upgrade

1.  Verify that Studio shows no errors in the **Problems** or **Console** views and that `pom.xml`
    resolves successfully.

2.  Test each connection type used by your app, including TLS and proxy configurations.

3.  Refresh v47 metadata and test request and response mappings for migrated operations with
    representative data.

4.  Test authentication faults, insufficient privileges, invalid IDs, connectivity failures, and
    timeouts. A timeout doesn’t trigger reconnection retries because Workday might already have
    applied the request.

5.  Test source startup, restart, watermark recovery, and limit-hit polling windows. Check
    downstream duplicate handling during replay.

6.  Validate the upgraded application in a non-production Workday tenant before production
    deployment.

## Troubleshooting

If metadata isn’t refreshed after upgrading, restart Studio and regenerate the operation metadata.
If a removed Workday operation can’t be resolved, update its **Operation** value and mappings as
described in [Removed Workday Operations](#removed-workday-operations).

For startup validation, authentication, and timeout errors, see
[Troubleshooting Workday Connector](https://docs.mulesoft.com/workday-connector/latest/workday-connector-troubleshoot).

## Revert the Upgrade

To revert, restore the backed-up application and its previous `mule-workday-connector` version, such
as `16.7.1`, in `pom.xml`.

Restore the previous timeout XML attributes, X.509 settings, Workday operation choices, mappings,
custom Java imports, and source configuration. Review source state before restarting because 17.x
watermarks represent polling-window ends, not 16.x emission times.

## See Also

- [Workday Connector Reference](https://docs.mulesoft.com/workday-connector/latest/workday-reference)

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Salesforce Help](https://help.salesforce.com)
