---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eed4053e63853c21383f4bdce558b695528a501759a03c36b503d7e83768c109
title: Enable Optional Request and Response Logging for HTTP Calls
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_25_10_service_request_response_logging.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_10_service_request_response_logging.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4dcc6bd5da7795500f46d4c530964495577ec122a53ad9ddbc97fec9a68191a4
description: Control request and response logging for outgoing service calls by enabling the Communication Log setting for individual services. When enabled, this feature logs request and response details including headers. This feature provides enhanced visibility into external service communications and helps you validate authentication headers and troubleshoot integration issues.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Enable Optional Request and Response Logging for HTTP Calls

Control request and response logging for outgoing service calls by enabling the Communication Log setting for individual services. When enabled, this feature logs request and response details including headers. This feature provides enhanced visibility into external service communications and helps you validate authentication headers and troubleshoot integration issues.

You can now enable request and response logging for outgoing HTTP client calls with automatic redaction of sensitive data. This feature logs complete request and response details including headers, making it especially useful for validating custom authentication headers and troubleshooting third-party service integrations.

The `dw.net.HTTPClientLoggingConfig` class now provides greater control over logging behavior and sensitive data redaction. You configure which fields, headers, and data patterns should be redacted to protect sensitive information like passwords, credit card numbers, and authentication tokens. Logging only occurs when both Business Manager settings and API configurations are enabled.

**Where:** This feature applies to B2C Commerce.

**How:** In your script code, configure logging with the `HTTPClientLoggingConfig` class. You must specify sensitive fields to redact or logging will be skipped. For example:

```
var httpClient = new dw.net.HTTPClient();
var config = new dw.net.HTTPClientLoggingConfig();

// Enable logging
config.setEnabled(true);
config.setLevel("INFO");

// Configure sensitive data redaction (required for logging to occur)
config.setSensitiveHeaders(["authorization", "x-api-key"]);
config.setSensitiveJsonFields(["password", "creditCard"]);
config.setSensitiveXmlFields(["password", "creditCard"]);

// Apply configuration
httpClient.setLoggingConfig(config);

// Make your HTTP call
httpClient.open('GET', 'https://api.example.com/endpoint');
httpClient.send();
```

If you configured your code as a service, in Business Manager, navigate to **Administration** | **Operations** | **Services**, select the service, and enable **Communication Log Enabled**.

#### See Also

- [Create a Web Service Configuration](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-webservices.html#create-a-web-service-configuration)
- [Class HTTPClient](https://salesforcecommercecloud.github.io/b2c-dev-doc/docs/upcoming/scriptapi/html/api/class_dw_net_HTTPClient.html)
- [Class HTTPClientLoggingConfig](https://salesforcecommercecloud.github.io/b2c-dev-doc/docs/upcoming/scriptapi/html/api/class_dw_net_HTTPClientLoggingConfig.html)