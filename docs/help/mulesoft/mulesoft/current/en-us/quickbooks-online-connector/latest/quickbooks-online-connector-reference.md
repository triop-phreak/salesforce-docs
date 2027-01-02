---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a8c8f3659c930682e9141b7fa154601e5e6801ef8860fb91fe33d621ebe3ece8
title: QuickBooks Online Connector 2.0 Reference
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/quickbooks-online-connector/latest/quickbooks-online-connector-reference.md
canonical_url: https://docs.mulesoft.com/quickbooks-online-connector/latest/quickbooks-online-connector-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4262bd1dd9c1a5c6eb667cd452f7e9bbb13f439e75a63e25fc1a528113b56f61
description: MuleSoft Documentation Site
products:
  - QuickBooks Online Connector
release: "2.0"
latest: true
---
---
product: QuickBooks Online Connector
version: 2.0
is-latest-version: true
---

# QuickBooks Online Connector 2.0 Reference

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

> [!IMPORTANT] As of March 30, 2026 (Sandbox) and April 30, 2026 (Production), the QuickBooks Online
> Accounting API returns `FullyQualifiedName` in the `AccountRef.name` field for all entities and
> transactions. Previously, this field returned values inconsistently.
>
> To avoid integration issues, always use the `AccountRef.value` field when querying for account
> data. This change doesn’t affect write operations.
>
> For more information, see
> [Intuit’s announcement on Accounting API changes](https://medium.com/intuitdev/upcoming-changes-to-accounting-apis-that-may-impact-your-application-023386ca2c52).

## Configurations

---

### Config

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Name</p></td><td><p>String</p></td><td><p>The name for this configuration. Connectors reference the configuration with this name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Connection</p></td><td><div><div><p><a href="#Config_Auth">Auth Connection Provider</a></p></div></div></td><td><p>The connection types to provide to this configuration.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td><p>1</p></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td><p>MINUTES</p></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td><p>AUTO</p></td><td></td></tr><tr><td><p>Name</p></td><td><div><div><p>String</p></div></div></td><td><p>The identifier of this element used to reference it in other components</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Expiration Policy</p></td><td><div><div><p><a href="#ExpirationPolicy">Expiration Policy</a></p></div></div></td><td><p>Configures the minimum amount of time that a dynamic configuration instance can remain idle before Mule considers it eligible for expiration. This does not mean that the platform expires the instance at the exact moment that it becomes eligible. Mule purges the instances as appropriate.</p></td><td></td><td></td></tr></tbody></table>

#### Connection Types

##### Auth Connection Provider

Use OAuth 2.0 to delegate user authentication to the service hosting the user account. For more
information, refer to
[Configuring OAuth 2.0 for Connectors](https://docs.mulesoft.com/connectors/introduction/intro-config-oauth2),
[Configuring OAuth 2.0 for Connectors on CloudHub](https://docs.mulesoft.com/connectors/introduction/intro-config-oauth2-cloudhub),
or [OAuth Support in the SDK](https://docs.mulesoft.com/mule-sdk/latest/oauth).

###### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Default Headers</p></td><td><div><div><p>Array of <a href="#DefaultHeader">Default Header</a></p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Query Parameters</p></td><td><div><div><p>Array of <a href="#DefaultQueryParam">Default Query Param</a></p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Connection Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for establishing connections to the remote service</p></td><td><p>30</p></td><td></td></tr><tr><td><p>Connection Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Connection Timeout</p></td><td><p>SECONDS</p></td><td></td></tr><tr><td><p>Use Persistent Connections</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If false, each connection will be closed after the first request is completed.</p></td><td><p>true</p></td><td></td></tr><tr><td><p>Max Connections</p></td><td><div><div><p>Number</p></div></div></td><td><p>The maximum number of outbound connections to keep open at the same time</p></td><td><p>-1</p></td><td></td></tr><tr><td><p>Connection Idle Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>A timeout for how long a connection can remain idle before it is closed</p></td><td><p>30</p></td><td></td></tr><tr><td><p>Connection Idle Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the connection Idle Timeout</p></td><td><p>SECONDS</p></td><td></td></tr><tr><td><p>Proxy Config</p></td><td><div><div><p><a href="#Proxy">Proxy</a></p></div></div></td><td><p>Reusable configuration element for outbound connections through a proxy</p></td><td></td><td></td></tr><tr><td><p>Stream Response</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether or not received responses should be streamed</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Response Buffer Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>The space in bytes for the buffer where the HTTP response will be stored.</p></td><td><p>-1</p></td><td></td></tr><tr><td><p>Base Uri</p></td><td><div><div><p>String</p></div></div></td><td><p>Parameter base URI, each instance/tenant gets its own</p></td><td><p><code>https://sandbox-quickbooks.api.intuit.com/v3/company/{companyId}</code></p></td><td></td></tr><tr><td><p>State</p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>A String value that you send when the OAuth dance is initiated and that is returned back by the service provider with the token callback.</p></div><div><div data-type="NOTE"><div><p>Although the <strong>State</strong> parameter is optional, QuickBooks requires it. You can pass the <strong>State</strong> parameter either directly to the OAuth dance or pass it through the <strong>Resource Owner Id</strong> (in multi-tenancy environments), for example, <code>/authorize?state=test_state</code>. Failing to do so results in a <code>The state query parameter is missing from the authorization request</code> error from QuickBooks.</p></div><div><p>The <strong>State</strong> parameter will be deprecated in a future release.</p></div></div></div></div></td><td><p>security_token</p></td><td></td></tr><tr><td><p>TLS Configuration</p></td><td><div><div><p><a href="#Tls">Tls</a></p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Reconnection</p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><p>When the application is deployed, a connectivity test is performed on all connectors. If set to true, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></td><td></td><td></td></tr><tr><td><p>Consumer Key</p></td><td><div><div><p>String</p></div></div></td><td><p>The OAuth consumerKey as registered with the service provider</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Consumer Secret</p></td><td><div><div><p>String</p></div></div></td><td><p>The OAuth consumerSecret as registered with the service provider</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Authorization Url</p></td><td><div><div><p>String</p></div></div></td><td><p>The service provider’s authorization endpoint URL</p></td><td><p><code>https://appcenter.intuit.com/connect/oauth2</code></p></td><td></td></tr><tr><td><p>Access Token Url</p></td><td><div><div><p>String</p></div></div></td><td><p>The service provider’s accessToken endpoint URL</p></td><td><p><code>https://oauth.platform.intuit.com/oauth2/v1/tokens/bearer</code></p></td><td></td></tr><tr><td><p>Scopes</p></td><td><div><div><p>String</p></div></div></td><td><p>The OAuth scopes to be requested during the dance. If not provided, it defaults to those in the annotation</p></td><td></td><td></td></tr><tr><td><p>Resource Owner Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The resourceOwnerId which each component should use if it doesn’t reference otherwise.</p></td><td></td><td></td></tr><tr><td><p>Before</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a flow to execute right before starting the OAuth dance</p></td><td></td><td></td></tr><tr><td><p>After</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a flow to execute right after an accessToken has been received</p></td><td></td><td></td></tr><tr><td><p>Listener Config</p></td><td><div><div><p>String</p></div></div></td><td><p>A reference to a &lt;http:listener-config /&gt; to use to create the listener that will catch the access token callback endpoint.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Callback Path</p></td><td><div><div><p>String</p></div></div></td><td><p>The path of the access token callback endpoint</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Authorize Path</p></td><td><div><div><p>String</p></div></div></td><td><p>The path of the local http endpoint which triggers the OAuth dance</p></td><td></td><td><p>x</p></td></tr><tr><td><p>External Callback Url</p></td><td><div><div><p>String</p></div></div></td><td><p>If the callback endpoint is behind a proxy or should be accessed through a non direct URL, use this parameter to tell the OAuth provider the URL it should use to access the callback</p></td><td></td><td></td></tr><tr><td><p>Object Store</p></td><td><div><div><p>String</p></div></div></td><td><p>A reference to the object store that should be used to store each resource owner id’s data. If not specified, runtime will automatically provision the default one.</p></td><td></td><td></td></tr></tbody></table>

## Associated Operations

- [Get account by account id](#Account1get)

- [Create account](#AccountPost2)

- [Create account update](#AccountUpdate)

- [Get attachable by attachable id](#Attachable5000000000000029383get)

- [Create attachable](#AttachablePost3)

- [Create batch](#BatchPost)

- [Get bill by bill id](#Bill1get)

- [Create bill](#BillPost3)

- [Get billpayment by billpayment id](#Billpayment118get)

- [Create billpayment](#BillpaymentPost3)

- [Get cdc](#CdcGet)

- [Get class by class id](#Class5000000000000018727get)

- [Create class](#ClassPost3)

- [Get companyinfo by company id](#CompanyinfoByCompanyidGet)

- [Get creditmemo by creditmemo id](#Creditmemo160get)

- [Create creditmemo](#CreditmemoPost3)

- [Get customer by customer id](#Customer63get)

- [Create customer](#CustomerPost3)

- [Get department by department id](#Department1get)

- [Create department](#DepartmentPost3)

- [Get deposit by deposit id](#Deposit162get)

- [Create deposit](#DepositPost3)

- [Get employee by employee id](#Employee68get)

- [Create employee](#EmployeePost3)

- [Get estimate by estimate id](#Estimate163get)

- [Create estimate](#EstimatePost3)

- [Get exchangerate](#ExchangerateGet)

- [Get invoice by invoice id](#Invoice147get)

- [Create invoice](#InvoicePost4)

- [Get item by item id](#ItemIdget)

- [Create item](#ItemPost3)

- [Get journalentry by journalentry id](#Journalentry8get)

- [Create journalentry](#JournalentryPost3)

- [Get payment by payment id](#Payment174get)

- [Create payment](#PaymentPost3)

- [Get paymentmethod by paymentmethod id](#Paymentmethod8get)

- [Create paymentmethod](#PaymentmethodPost3)

- [Get preferences](#PreferencesGet)

- [Create preferences](#PreferencesPost)

- [Get purchase by purchase id](#Purchase175get)

- [Create purchase](#PurchasePost3)

- [Get purchaseorder by purchaseorder id](#Purchaseorder178get)

- [Create purchaseorder](#PurchaseorderPost3)

- [Get query](#QueryPost32)

- [Get refundreceipt by refundreceipt id](#Refundreceipt66get)

- [Create refundreceipt](#RefundreceiptPost3)

- [Get reports account list](#ReportsAccountListGet)

- [Get reports aged payable detail](#ReportsAgedPayableDetailGet)

- [Get reports aged payables](#ReportsAgedPayablesGet)

- [Get reports aged receivable detail](#ReportsAgedReceivableDetailGet)

- [Get reports aged receivables](#ReportsAgedReceivablesGet)

- [Get reports balance sheet](#ReportsBalanceSheetGet)

- [Get reports cash flow](#ReportsCashFlowGet)

- [Get reports class sales](#ReportsClassSalesGet)

- [Get reports customer balance detail](#ReportsCustomerBalanceDetailGet)

- [Get reports customer balance](#ReportsCustomerBalanceGet)

- [Get reports customer income](#ReportsCustomerIncomeGet)

- [Get reports customer sales](#ReportsCustomerSalesGet)

- [Get reports department sales](#ReportsDepartmentSalesGet)

- [Get reports general ledger](#ReportsGeneralLedgerGet)

- [Get reports inventory valuation summary](#ReportsInventoryValuationSummaryGet)

- [Get reports item sales](#ReportsItemSalesGet)

- [Get reports profit and loss detail](#ReportsProfitAndLossDetailGet)

- [Get reports profit and loss](#ReportsProfitAndLossGet)

- [Get reports transaction list](#ReportsTransactionListGet)

- [Get reports trial balance](#ReportsTrialBalanceGet)

- [Get reports vendor balance detail](#ReportsVendorBalanceDetailGet)

- [Get reports vendor balance](#ReportsVendorBalanceGet)

- [Get reports vendor expenses](#ReportsVendorExpensesGet)

- [Get salesreceipt by salesreceipt id](#Salesreceipt181get)

- [Create salesreceipt](#SalesreceiptPost4)

- [Get taxagency by taxagency id](#Taxagency3get)

- [Create taxagency](#TaxagencyPost)

- [Get taxcode by taxcode id](#Taxcode2get)

- [Get taxrate by taxrate id](#Taxrate1get)

- [Create taxservice taxcode](#TaxserviceTaxcodePost)

- [Get term by term id](#Term8get)

- [Create term](#TermPost3)

- [Create timeactivity](#TimeactivityPost4)

- [Get transfer by transfer id](#Transfer184get)

- [Create transfer](#TransferPost3)

- [Unauthorize](#Unauthorize)

- [Create upload](#UploadPost)

- [Get vendor by vendor id](#Vendor70get)

- [Create vendor](#VendorPost3)

- [Get vendorcredit by vendorcredit id](#Vendorcredit185get)

- [Create vendorcredit](#VendorcreditPost3)

## Associated Sources

- [On new customer](#OnNewCustomerTrigger)

- [On new invoice](#OnNewInvoiceTrigger)

- [On new item](#OnNewItemTrigger)

- [On updated customer](#OnUpdatedCustomerTrigger)

- [On updated invoice](#OnUpdatedInvoiceTrigger)

- [On updated item](#OnUpdatedItemTrigger)

## Operations

## Get account by account id

`<quickbooks-online-connector-mule-4:account1get>`

Retrieve an account by Id This operation makes an HTTP GET request to the /account/{accountId}
endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Account Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Account Id</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Create account

`<quickbooks-online-connector-mule-4:account-post2>`

Create a new Account This operation makes an HTTP POST request to the /account endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>the content to use</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Create account update

`<quickbooks-online-connector-mule-4:account-update>`

Update a new Account This operation makes an HTTP POST request to the /account/update endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>the content to use</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Get attachable by attachable id

`<quickbooks-online-connector-mule-4:attachable5000000000000029383get>`

Retrieve an attachable object by Id This operation makes an HTTP GET request to the
/attachable/{attachableId} endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Attachable Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Attachable Id</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Create attachable

`<quickbooks-online-connector-mule-4:attachable-post3>`

Create an attachable object This operation makes an HTTP POST request to the /attachable endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>the content to use</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Create batch

`<quickbooks-online-connector-mule-4:batch-post>`

Multiple operations using batch query This operation makes an HTTP POST request to the /batch
endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>the content to use</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Get bill by bill id

`<quickbooks-online-connector-mule-4:bill1get>`

Retrieve a bill by Id This operation makes an HTTP GET request to the /bill/{billId} endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Bill Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Bill Id</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Create bill

`<quickbooks-online-connector-mule-4:bill-post3>`

Create a bill This operation makes an HTTP POST request to the /bill endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>the content to use</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Get billpayment by billpayment id

`<quickbooks-online-connector-mule-4:billpayment118get>`

Retrieve Bill Payment by Id This operation makes an HTTP GET request to the
/billpayment/{billpaymentId} endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Billpayment Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Billpayment Id</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Create billpayment

`<quickbooks-online-connector-mule-4:billpayment-post3>`

Update a Bill Payment This operation makes an HTTP POST request to the /billpayment endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>the content to use</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Get cdc

`<quickbooks-online-connector-mule-4:cdc-get>`

Retrieve changed Bill and invoice objects This operation makes an HTTP GET request to the /cdc
endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>entities</p></td><td><div><div><p>String</p></div></div></td><td><p>entities</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Changed Since</p></td><td><div><div><p>String</p></div></div></td><td><p>Changed Since</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Get class by class id

`<quickbooks-online-connector-mule-4:class5000000000000018727get>`

Read a Class object by Id This operation makes an HTTP GET request to the /class/{classId} endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Class Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Class Id</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Create class

`<quickbooks-online-connector-mule-4:class-post3>`

Create a Class object This operation makes an HTTP POST request to the /class endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>the content to use</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Get companyinfo by company id

`<quickbooks-online-connector-mule-4:companyinfo-by-companyid-get>`

Get company info This operation makes an HTTP GET request to the /companyinfo/{companyId} endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>companyid</p></td><td><div><div><p>String</p></div></div></td><td><p>companyid</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Get creditmemo by creditmemo id

`<quickbooks-online-connector-mule-4:creditmemo160get>`

Read a credit memo by Id This operation makes an HTTP GET request to the /creditmemo/{creditmemoId}
endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Creditmemo Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Creditmemo Id</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Create creditmemo

`<quickbooks-online-connector-mule-4:creditmemo-post3>`

Update a credit memo This operation makes an HTTP POST request to the /creditmemo endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>the content to use</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Get customer by customer id

`<quickbooks-online-connector-mule-4:customer63get>`

Read a customer entry by Id This operation makes an HTTP GET request to the /customer/{customerId}
endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Customer Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Customer Id</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Create customer

`<quickbooks-online-connector-mule-4:customer-post3>`

Create a customer This operation makes an HTTP POST request to the /customer endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>the content to use</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Get department by department id

`<quickbooks-online-connector-mule-4:department1get>`

Read a department object This operation makes an HTTP GET request to the /department/{departmentId}
endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Department Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Department Id</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Create department

`<quickbooks-online-connector-mule-4:department-post3>`

Create a department object This operation makes an HTTP POST request to the /department endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>the content to use</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Get deposit by deposit id

`<quickbooks-online-connector-mule-4:deposit162get>`

Read a deposit object by Id This operation makes an HTTP GET request to the /deposit/{depositId}
endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Deposit Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Deposit Id</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Create deposit

`<quickbooks-online-connector-mule-4:deposit-post3>`

Update a deposit object This operation makes an HTTP POST request to the /deposit endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>the content to use</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Get employee by employee id

`<quickbooks-online-connector-mule-4:employee68get>`

Retrieve an employee object by Id This operation makes an HTTP GET request to the
/employee/{employeeId} endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Employee Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Employee Id</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Create employee

`<quickbooks-online-connector-mule-4:employee-post3>`

Delete an employee object This operation makes an HTTP POST request to the /employee endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>the content to use</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Get estimate by estimate id

`<quickbooks-online-connector-mule-4:estimate163get>`

Read an Estimate object by Id This operation makes an HTTP GET request to the /estimate/{estimateId}
endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Estimate Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Estimate Id</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Create estimate

`<quickbooks-online-connector-mule-4:estimate-post3>`

Update an Estimate object This operation makes an HTTP POST request to the /estimate endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>the content to use</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Get exchangerate

`<quickbooks-online-connector-mule-4:exchangerate-get>`

Get Exchange Rate This operation makes an HTTP GET request to the /exchangerate endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>sourcecurrencycode</p></td><td><div><div><p>String</p></div></div></td><td><p>sourcecurrencycode</p></td><td></td><td><p>x</p></td></tr><tr><td><p>asofdate</p></td><td><div><div><p>String</p></div></div></td><td><p>asofdate</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Get invoice by invoice id

`<quickbooks-online-connector-mule-4:invoice147get>`

Read an invoice object by Id This operation makes an HTTP GET request to the /invoice/{invoiceId}
endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Invoice Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Invoice Id</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Create invoice

`<quickbooks-online-connector-mule-4:invoice-post4>`

Create an invoice object This operation makes an HTTP POST request to the /invoice endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>the content to use</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Get item by item id

`<quickbooks-online-connector-mule-4:item-idget>`

Read an Item by Id This operation makes an HTTP GET request to the /item/{itemId} endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Item Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Item Id</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Create item

`<quickbooks-online-connector-mule-4:item-post3>`

Create an item object This operation makes an HTTP POST request to the /item endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>the content to use</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Get journalentry by journalentry id

`<quickbooks-online-connector-mule-4:journalentry8get>`

Read a journal entry object by Id This operation makes an HTTP GET request to the
/journalentry/{journalentryId} endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Journalentry Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Journalentry Id</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Create journalentry

`<quickbooks-online-connector-mule-4:journalentry-post3>`

Create a journal entry object This operation makes an HTTP POST request to the /journalentry
endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>the content to use</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Get payment by payment id

`<quickbooks-online-connector-mule-4:payment174get>`

Read a payment object by Id This operation makes an HTTP GET request to the /payment/{paymentId}
endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Payment Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Payment Id</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Create payment

`<quickbooks-online-connector-mule-4:payment-post3>`

Create a payment object This operation makes an HTTP POST request to the /payment endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>the content to use</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Get paymentmethod by paymentmethod id

`<quickbooks-online-connector-mule-4:paymentmethod8get>`

Read a payment method This operation makes an HTTP GET request to the
/paymentmethod/{paymentmethodId} endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Paymentmethod Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Paymentmethod Id</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Create paymentmethod

`<quickbooks-online-connector-mule-4:paymentmethod-post3>`

Update a payment method This operation makes an HTTP POST request to the /paymentmethod endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>the content to use</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Get preferences

`<quickbooks-online-connector-mule-4:preferences-get>`

Read the preference object This operation makes an HTTP GET request to the /preferences endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Create preferences

`<quickbooks-online-connector-mule-4:preferences-post>`

Update the preference object endpoint This operation makes an HTTP POST request to the /preferences
endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>the content to use</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Get purchase by purchase id

`<quickbooks-online-connector-mule-4:purchase175get>`

Read a puchase object by Id This operation makes an HTTP GET request to the /purchase/{purchaseId}
endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Purchase Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Purchase Id</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Create purchase

`<quickbooks-online-connector-mule-4:purchase-post3>`

Create a purchase object This operation makes an HTTP POST request to the /purchase endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>the content to use</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Get purchaseorder by purchaseorder id

`<quickbooks-online-connector-mule-4:purchaseorder178get>`

Read a purchase-order object This operation makes an HTTP GET request to the
/purchaseorder/{purchaseorderId} endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Purchaseorder Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Purchaseorder Id</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Create purchaseorder

`<quickbooks-online-connector-mule-4:purchaseorder-post3>`

Create a purchase-order object This operation makes an HTTP POST request to the /purchaseorder
endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>the content to use</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Get query

`<quickbooks-online-connector-mule-4:query-post32>`

Read all transfer objects using the Query endpoint This operation makes an HTTP GET request to the
/query endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>query</p></td><td><div><div><p>String</p></div></div></td><td><p>query</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Get refundreceipt by refundreceipt id

`<quickbooks-online-connector-mule-4:refundreceipt66get>`

Read a refund-receipt object This operation makes an HTTP GET request to the
/refundreceipt/{refundreceiptId} endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Refundreceipt Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Refundreceipt Id</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Create refundreceipt

`<quickbooks-online-connector-mule-4:refundreceipt-post3>`

Update a refund-receipt object This operation makes an HTTP POST request to the /refundreceipt
endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>the content to use</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Get reports account list

`<quickbooks-online-connector-mule-4:reports-account-list-get>`

Report - Account list detail This operation makes an HTTP GET request to the /reports/AccountList
endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Get reports aged payable detail

`<quickbooks-online-connector-mule-4:reports-aged-payable-detail-get>`

Report - Aged Payable aging detail This operation makes an HTTP GET request to the
/reports/AgedPayableDetail endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Get reports aged payables

`<quickbooks-online-connector-mule-4:reports-aged-payables-get>`

Report - Aged Payable aging summary This operation makes an HTTP GET request to the
/reports/AgedPayables endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Get reports aged receivable detail

`<quickbooks-online-connector-mule-4:reports-aged-receivable-detail-get>`

Report - Aged Receivable Detail aging detail This operation makes an HTTP GET request to the
/reports/AgedReceivableDetail endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Get reports aged receivables

`<quickbooks-online-connector-mule-4:reports-aged-receivables-get>`

Report - Aged Receivable aging summary This operation makes an HTTP GET request to the
/reports/AgedReceivables endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Get reports balance sheet

`<quickbooks-online-connector-mule-4:reports-balance-sheet-get>`

Report - Balance Sheet This operation makes an HTTP GET request to the /reports/BalanceSheet
endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Get reports cash flow

`<quickbooks-online-connector-mule-4:reports-cash-flow-get>`

Report - Cash Flow This operation makes an HTTP GET request to the /reports/CashFlow endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Get reports class sales

`<quickbooks-online-connector-mule-4:reports-class-sales-get>`

Report - Cash Sales This operation makes an HTTP GET request to the /reports/ClassSales endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Get reports customer balance detail

`<quickbooks-online-connector-mule-4:reports-customer-balance-detail-get>`

Report - Customer Balance Detail This operation makes an HTTP GET request to the
/reports/CustomerBalanceDetail endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Get reports customer balance

`<quickbooks-online-connector-mule-4:reports-customer-balance-get>`

Report - Customer Balance This operation makes an HTTP GET request to the /reports/CustomerBalance
endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Get reports customer income

`<quickbooks-online-connector-mule-4:reports-customer-income-get>`

Report - Customer Income This operation makes an HTTP GET request to the /reports/CustomerIncome
endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Get reports customer sales

`<quickbooks-online-connector-mule-4:reports-customer-sales-get>`

Report - Customer Sales This operation makes an HTTP GET request to the /reports/CustomerSales
endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Get reports department sales

`<quickbooks-online-connector-mule-4:reports-department-sales-get>`

Report - Department Sales This operation makes an HTTP GET request to the /reports/DepartmentSales
endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Get reports general ledger

`<quickbooks-online-connector-mule-4:reports-general-ledger-get>`

Report - General Ledger This operation makes an HTTP GET request to the /reports/GeneralLedger
endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Get reports inventory valuation summary

`<quickbooks-online-connector-mule-4:reports-inventory-valuation-summary-get>`

Report - Inventory Valuation Summary This operation makes an HTTP GET request to the
/reports/InventoryValuationSummary endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Get reports item sales

`<quickbooks-online-connector-mule-4:reports-item-sales-get>`

Report - Item Sales This operation makes an HTTP GET request to the /reports/ItemSales endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Get reports profit and loss detail

`<quickbooks-online-connector-mule-4:reports-profit-and-loss-detail-get>`

Report - Profit and Loss Detail This operation makes an HTTP GET request to the
/reports/ProfitAndLossDetail endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Get reports profit and loss

`<quickbooks-online-connector-mule-4:reports-profit-and-loss-get>`

Report - Profit and Loss This operation makes an HTTP GET request to the /reports/ProfitAndLoss
endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Get reports transaction list

`<quickbooks-online-connector-mule-4:reports-transaction-list-get>`

Report - Trial List This operation makes an HTTP GET request to the /reports/TransactionList
endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Get reports trial balance

`<quickbooks-online-connector-mule-4:reports-trial-balance-get>`

Report - Trial Balance This operation makes an HTTP GET request to the /reports/TrialBalance
endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Get reports vendor balance detail

`<quickbooks-online-connector-mule-4:reports-vendor-balance-detail-get>`

Report - Vendor Balance Detail This operation makes an HTTP GET request to the
/reports/VendorBalanceDetail endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Get reports vendor balance

`<quickbooks-online-connector-mule-4:reports-vendor-balance-get>`

Report - Vendor Balance This operation makes an HTTP GET request to the /reports/VendorBalance
endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Get reports vendor expenses

`<quickbooks-online-connector-mule-4:reports-vendor-expenses-get>`

Report - Vendor Expense This operation makes an HTTP GET request to the /reports/VendorExpenses
endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Get salesreceipt by salesreceipt id

`<quickbooks-online-connector-mule-4:salesreceipt181get>`

Create a sales receipt object This operation makes an HTTP GET request to the
/salesreceipt/{salesreceiptId} endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Salesreceipt Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Salesreceipt Id</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Create salesreceipt

`<quickbooks-online-connector-mule-4:salesreceipt-post4>`

Create an sales receipt object This operation makes an HTTP POST request to the /salesreceipt
endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>the content to use</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Get taxagency by taxagency id

`<quickbooks-online-connector-mule-4:taxagency3get>`

Get a tax-agency object by Id This operation makes an HTTP GET request to the
/taxagency/{taxagencyId} endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Taxagency Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Taxagency Id</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Create taxagency

`<quickbooks-online-connector-mule-4:taxagency-post>`

Create a tax-agency object This operation makes an HTTP POST request to the /taxagency endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>the content to use</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Get taxcode by taxcode id

`<quickbooks-online-connector-mule-4:taxcode2get>`

Read a tax code by Id This operation makes an HTTP GET request to the /taxcode/{taxcodeId} endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Taxcode Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Taxcode Id</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Get taxrate by taxrate id

`<quickbooks-online-connector-mule-4:taxrate1get>`

Read a tax rate by Id This operation makes an HTTP GET request to the /taxrate/{taxrateId} endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Taxrate Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Taxrate Id</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Create taxservice taxcode

`<quickbooks-online-connector-mule-4:taxservice-taxcode-post>`

Use Tax Service to create tax code and corresponding tax rates This operation makes an HTTP POST
request to the /taxservice/taxcode endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>the content to use</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Get term by term id

`<quickbooks-online-connector-mule-4:term8get>`

Read a term object by Id This operation makes an HTTP GET request to the /term/{termId} endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Term Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Term Id</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Create term

`<quickbooks-online-connector-mule-4:term-post3>`

Update a term object This operation makes an HTTP POST request to the /term endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>the content to use</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Create timeactivity

`<quickbooks-online-connector-mule-4:timeactivity-post4>`

Create a term object This operation makes an HTTP POST request to the /timeactivity endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>the content to use</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Get transfer by transfer id

`<quickbooks-online-connector-mule-4:transfer184get>`

Read a transfer object by Id This operation makes an HTTP GET request to the /transfer/{transferId}
endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Transfer Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Transfer Id</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Create transfer

`<quickbooks-online-connector-mule-4:transfer-post3>`

Create a transfer object This operation makes an HTTP POST request to the /transfer endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>the content to use</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Unauthorize

`<quickbooks-online-connector-mule-4:unauthorize>`

Deletes all the access token information of a given resource owner ID so that it’s impossible to
execute any operation for that user without doing the authorization dance again

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Resource Owner Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The ID of the resource owner which access should be invalidated</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

## Create upload

`<quickbooks-online-connector-mule-4:upload-post>`

Uploading and linking new attachments. This operation makes an HTTP POST request to the /upload
endpoint.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>File _ content _ 0 - Body</p></td><td><div><div><p>String</p></div></div></td><td><p>The content of the 'File content 0' part.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>File content 0 Filename</p></td><td><div><div><p>String</p></div></div></td><td><p>The filename of the 'File content 0' part (just the name, do not include path).</p></td><td></td><td><p>x</p></td></tr><tr><td><p>File _ metadata _ 0 - Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>The content of the 'File metadata 0' part.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Get vendor by vendor id

`<quickbooks-online-connector-mule-4:vendor70get>`

Read a vendor object by Id This operation makes an HTTP GET request to the /vendor/{vendorId}
endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Vendor Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Vendor Id</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Create vendor

`<quickbooks-online-connector-mule-4:vendor-post3>`

Update a vendor object This operation makes an HTTP POST request to the /vendor endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>the content to use</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Get vendorcredit by vendorcredit id

`<quickbooks-online-connector-mule-4:vendorcredit185get>`

Read a vendor credit object by Id This operation makes an HTTP GET request to the
/vendorcredit/{vendorcreditId} endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Vendorcredit Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Vendorcredit Id</p></td><td></td><td><p>x</p></td></tr><tr><td><p>minorversion</p></td><td><div><div><p>String</p></div></div></td><td><p>minorversion</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td><p>#[null]</p></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Create vendorcredit

`<quickbooks-online-connector-mule-4:vendorcredit-post3>`

Delete a vendor credit object by Id This operation makes an HTTP POST request to the /vendorcredit
endpoint

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>operation</p></td><td><div><div><p>String</p></div></div></td><td><p>operation</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Agent</p></td><td><div><div><p>String</p></div></div></td><td><p>User Agent</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Body</p></td><td><div><div><p>Any</p></div></div></td><td><p>the content to use</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Custom Query Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Custom Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Response Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The timeout for request to the remote service.</p></td><td></td><td></td></tr><tr><td><p>Response Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit which qualifies the Response Timeout}</p></td><td></td><td></td></tr><tr><td><p>Streaming Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>ALWAYS</p></li><li><p>NEVER</p></li></ul></div></div></td><td><p>Defines if the request should be sent using streaming. Setting the value to AUTO will automatically define the best strategy based on the request content.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

### Throws

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:BAD\_REQUEST

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CLIENT\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:CONNECTIVITY

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:INTERNAL\_SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_ACCEPTABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:NOT\_FOUND

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:RETRY\_EXHAUSTED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVER\_ERROR

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:SERVICE\_UNAVAILABLE

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TIMEOUT

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:TOO\_MANY\_REQUESTS

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNAUTHORIZED

- QUICKBOOKS-ONLINE-CONNECTOR-MULE-4:UNSUPPORTED\_MEDIA\_TYPE

## Sources

## On new customer

`<quickbooks-online-connector-mule-4:on-new-customer-trigger>`

Triggers an event for every new customer.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Created time</p></td><td><div><div><p>String</p></div></div></td><td><p>Returns the results of the query from a given timestamp.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration used to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Primary Node Only</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Determines whether to execute this source on only the primary node when running Mule instances in a cluster.</p></td><td></td><td></td></tr><tr><td><p>Scheduling Strategy</p></td><td><div><div><p>scheduling-strategy</p></div></div></td><td><p>Configures the scheduler that triggers the polling.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Redelivery Policy</p></td><td><div><div><p>RedeliveryPolicy</p></div></div></td><td><p>Defines a policy for processing the redelivery of the same message.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>Retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

## On new invoice

`<quickbooks-online-connector-mule-4:on-new-invoice-trigger>`

Triggers an event for every new invoice.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Created time</p></td><td><div><div><p>String</p></div></div></td><td><p>Returns the results of the query from a given timestamp.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration used to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Primary Node Only</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Determines whether to execute this source on only the primary node when running Mule instances in a cluster.</p></td><td></td><td></td></tr><tr><td><p>Scheduling Strategy</p></td><td><div><div><p>scheduling-strategy</p></div></div></td><td><p>Configures the scheduler that triggers the polling.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Redelivery Policy</p></td><td><div><div><p>RedeliveryPolicy</p></div></div></td><td><p>Defines a policy for processing the redelivery of the same message.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>Retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

## On new item

`<quickbooks-online-connector-mule-4:on-new-item-trigger>`

Triggers an event for every new item.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Created time</p></td><td><div><div><p>String</p></div></div></td><td><p>Returns the results of the query from a given timestamp.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration used to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Primary Node Only</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Determines whether to execute this source on only the primary node when running Mule instances in a cluster.</p></td><td></td><td></td></tr><tr><td><p>Scheduling Strategy</p></td><td><div><div><p>scheduling-strategy</p></div></div></td><td><p>Configures the scheduler that triggers the polling.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Redelivery Policy</p></td><td><div><div><p>RedeliveryPolicy</p></div></div></td><td><p>Defines a policy for processing the redelivery of the same message.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>Retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

## On updated customer

`<quickbooks-online-connector-mule-4:on-updated-customer-trigger>`

Triggers an event for every updated customer.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Last Updated Time</p></td><td><div><div><p>String</p></div></div></td><td><p>Returns the results of the query from a given timestamp.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration used to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Primary Node Only</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Determines whether to execute this source on only the primary node when running Mule instances in a cluster.</p></td><td></td><td></td></tr><tr><td><p>Scheduling Strategy</p></td><td><div><div><p>scheduling-strategy</p></div></div></td><td><p>Configures the scheduler that triggers the polling.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Redelivery Policy</p></td><td><div><div><p>RedeliveryPolicy</p></div></div></td><td><p>Defines a policy for processing the redelivery of the same message.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>Retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

## On updated invoice

`<quickbooks-online-connector-mule-4:on-updated-invoice-trigger>`

Triggers an event for every updated invoice.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Last Updated Time</p></td><td><div><div><p>String</p></div></div></td><td><p>Returns the results of the query from a given timestamp.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration used to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Primary Node Only</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Determines whether to execute this source on only the primary node when running Mule instances in a cluster.</p></td><td></td><td></td></tr><tr><td><p>Scheduling Strategy</p></td><td><div><div><p>scheduling-strategy</p></div></div></td><td><p>Configures the scheduler that triggers the polling.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Redelivery Policy</p></td><td><div><div><p>RedeliveryPolicy</p></div></div></td><td><p>Defines a policy for processing the redelivery of the same message.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>Retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

## On updated item

`<quickbooks-online-connector-mule-4:on-updated-item-trigger>`

Triggers an event for every updated item.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Last Updated Time</p></td><td><div><div><p>String</p></div></div></td><td><p>Returns the results of the query from a given timestamp.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration used to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Primary Node Only</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Determines whether to execute this source on only the primary node when running Mule instances in a cluster.</p></td><td></td><td></td></tr><tr><td><p>Scheduling Strategy</p></td><td><div><div><p>scheduling-strategy</p></div></div></td><td><p>Configures the scheduler that triggers the polling.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Redelivery Policy</p></td><td><div><div><p>RedeliveryPolicy</p></div></div></td><td><p>Defines a policy for processing the redelivery of the same message.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>Retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#HttpResponseAttributes">Http Response Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#Config)

## Types

### Default Header

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### Default Query Param

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### Proxy

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Host</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Port</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Username</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Non Proxy Hosts</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Tls

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Enabled Protocols</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>A comma-separated list of protocols enabled for this context.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Enabled Cipher Suites</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>A comma-separated list of cipher suites enabled for this context.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Trust Store</strong></p></td><td><div><div><p><a href="#TrustStore">Trust Store</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Key Store</strong></p></td><td><div><div><p><a href="#KeyStore">Key Store</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Revocation Check</strong></p></td><td><div><div><ul><li><p><a href="#StandardRevocationCheck">Standard Revocation Check</a></p></li><li><p><a href="#CustomOcspResponder">Custom Ocsp Responder</a></p></li><li><p><a href="#CrlFile">Crl File</a></p></li></ul></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Trust Store

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Path</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The location (which will be resolved relative to the current classpath and file system, if possible) of the trust store.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The password used to protect the trust store.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The type of store used.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Algorithm</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The algorithm used by the trust store.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Insecure</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If true, no certificate validations will be performed, rendering connections vulnerable to attacks. Use at your own risk.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Key Store

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Path</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The location (which will be resolved relative to the current classpath and file system, if possible) of the key store.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The type of store used.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Alias</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>When the key store contains many private keys, this attribute indicates the alias of the key that should be used. If not defined, the first key in the file will be used by default.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Key Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The password used to protect the private key.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The password used to protect the key store.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Algorithm</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The algorithm used by the key store.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Standard Revocation Check

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Only End Entities</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Only verify the last element of the certificate chain.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Prefer Crls</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Try CRL instead of OCSP first.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>No Fallback</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Do not use the secondary checking method (the one not selected before).</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Soft Fail</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Avoid verification failure when the revocation server can not be reached or is busy.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Custom Ocsp Responder

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Url</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The URL of the OCSP responder.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Cert Alias</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Alias of the signing certificate for the OCSP response (must be in the trust store), if present.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Crl File

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Path</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The path to the CRL file.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Reconnection

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Fails Deployment</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>When the application is deployed, a connectivity test is performed on all connectors. If set to true, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>The reconnection strategy to use.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Reconnect

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Frequency</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>How often in milliseconds to reconnect</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Blocking</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If false, the reconnection strategy will run in a separate, non-blocking thread</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Count</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>How many reconnection attempts to make.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Reconnect Forever

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Frequency</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>How often in milliseconds to reconnect</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Blocking</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If false, the reconnection strategy will run in a separate, non-blocking thread</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Expiration Policy

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Max Idle Time</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>A scalar time value for the maximum amount of time a dynamic configuration instance should be allowed to be idle before it’s considered eligible for expiration</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Time Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>A time unit that qualifies the maxIdleTime attribute</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Http Response Attributes

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Status Code</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Headers</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Reason Phrase</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### Repeatable In Memory Stream

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Initial Buffer Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The amount of memory that will be allocated to consume the stream and provide random access to it. If the stream contains more data than can be fit into this buffer, then the buffer expands according to the bufferSizeIncrement attribute, with an upper limit of maxInMemorySize.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Size Increment</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>This is by how much the buffer size expands if it exceeds its initial size. Setting a value of zero or lower means that the buffer should not expand, meaning that a STREAM_MAXIMUM_SIZE_EXCEEDED error is raised when the buffer gets full.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Buffer Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum amount of memory to use. If more than that is used then a STREAM_MAXIMUM_SIZE_EXCEEDED error is raised. A value lower than or equal to zero means no limit.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><div><div><p>The unit in which all these attributes are expressed</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Repeatable File Store Stream

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>In Memory Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Defines the maximum memory that the stream should use to keep data in memory. If more than that is consumed content on the disk is buffered.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><div><div><p>The unit in which maxInMemorySize is expressed</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>
