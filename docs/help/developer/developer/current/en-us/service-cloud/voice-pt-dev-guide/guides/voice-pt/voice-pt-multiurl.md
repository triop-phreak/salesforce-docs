---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c4bafc8700ed795e3efb1a7cb5f4560cf5ab47cf80aa6ceeb0a9f6edddd6a0c2
title: Configure Multiple Connector URLs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-multiurl.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-multiurl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4fa366a891ec42dece1c4bd5fb42402b8fb6f8a6336c45ced3901dadea253b4f
products:
  - Service Cloud Voice
---

# Configure Multiple Connector URLs

You can add multiple connector URLs and the corresponding login URLs in the managed package. The admin can select a connector URL during contact center creation or from the contact center details page.

1.  Set the `CapabilitiesSupportsMultiVendorConfig` field of the `ConversationVendorInfo` object to true.

2.  Implement the `service_cloud_voice.VendorConfigProvider` Apex interface and related classes.

    When the `CapabilitiesSupportsMultiVendorConfig` field is set to true, the `service_cloud_voice.VendorConfigProvider` Apex interface must be implemented. Otherwise, the `ConversationVendorInfo` object can’t be created or updated.


Use these sample code blocks as guides.

This sample interface definition implements the `VendorConfigProvider` Apex interface to send multiple connector and login URLs.

```nolang
global interface VendorConfigProvider {
/*
* @description Partners can use this interface implementation to support multiple connector urls for their CVI
* @param request This contains the request object of type VendorConfigRequest
* @see VendorConfigRequest
* @see VendorConfigResponse
* @since 258
*/
VendorConfigResponse getVendorConfigDetails(VendorConfigRequest request);
}

```

Implement the `VendorConfigRequest` Apex class to define the request payload for the `getVendorConfigDetails` method. This class definition represents the structure of the request containing information about the contact center. A sample implementation is:

```nolang
global with sharing class VendorConfigRequest {
private ContactCenterInfo contactCenterInfo;

/**
* Constructor for the VendorConfigRequest payload.
* @param contactCenterInfo - The contact center configuration used to determine the appropriate connector URLs.
*/
global VendorConfigRequest(ContactCenterInfo contactCenterInfo) {
this.contactCenterInfo = contactCenterInfo;
}

/**
* Returns the contact center information associated with this request.
*/
global ContactCenterInfo getContactCenterInfo() {
return this.contactCenterInfo;
}

/**
* Sets the contact center information for this request.
*/
global void setContactCenterInfo(ContactCenterInfo contactCenterInfo) {
this.contactCenterInfo = contactCenterInfo;
}
}

```

Implement the `VendorConfigResponse` Apex class to define the list of configurations returned to the system. This class definition represents the format of the response returned from the `getVendorConfigDetails` method. A sample implementation is:

```nolang
global with sharing class VendorConfigResponse extends PartnerResponse {
private List<VendorConfigInfo> vendorConfig;

/**
* Constructor for generating a VendorConfigResponse.
* @param vendorConfig - The list of connector and login URL configurations available for the admin.
*/
global VendorConfigResponse (boolean success, String errorMessage, List<VendorConfigInfo> vendorConfig) {
super(success, errorMessage);
this.vendorConfig = vendorConfig;
}

/**
* Returns the list of vendor configurations.
*/
global List<VendorConfigInfo> getVendorConfig() {
return this.vendorConfig;
}

/**
* Sets the list of vendor configurations.
*/
global void setVendorConfig(List<VendorConfigInfo> vendorConfig) {
this.vendorConfig = vendorConfig;
}
}

```

Implement the `VendorConfigInfo` Apex class to pair a connector URL with its corresponding login URL. This class serves as the primary pairing logic between the connector and login URLs. The class definition represents the structure of individual entries in the selection list for admins. A sample implementation is:

```nolang
global with sharing class VendorConfigInfo {
private VendorUrl connectorUrl;
private VendorUrl loginUrl;

/**
* Constructor for pairing a connector URL with a login URL.
* @param connectorUrl - The required connector URL for the contact center.
* @param loginUrl - The optional login URL; if null, the system uses the default login URL from the CVI.
*/
global VendorConfigInfo(VendorUrl connectorUrl, VendorUrl loginUrl) {
this.connectorUrl = connectorUrl;
this.loginUrl = loginUrl;
}

/**
* Returns the connector URL object.
*/
global VendorUrl getConnectorUrl() {
return this.connectorUrl;
}

/**
* Returns the login URL object.
*/
global VendorUrl getLoginUrl() {
return this.loginUrl;
}

/**
* Sets the connector URL object.
*/
global void setConnectorUrl(VendorUrl connectorUrl) {
this.connectorUrl = connectorUrl;
}

/**
* Sets the login URL object.
*/
global void setLoginUrl(VendorUrl loginUrl) {
this.loginUrl = loginUrl;
}
}

```

Implement the `VendorUrl` Apex class to define a specific URL endpoint along with the display name shown to admins in the UI. This class definition represents the structure of individual URL entries. Each URL has the actual URL and a display name field shown to admins in the selection list. A sample implementation is:

```nolang
global with sharing class VendorUrl {
private String url;
private String displayName;

/**
* Constructor for an individual URL endpoint entry.
* @param url - The actual endpoint URL string.
* @param displayName - The user-friendly label shown to admins in the UI.
*/
global VendorUrl(String url, String displayName) {
this.url = url;
this.displayName = displayName;
}

/**
* Returns the endpoint URL string.
*/
global String getUrl() {
return this.url;
}

/**
* Returns the display name of the URL entry.
*/
global String getDisplayName() {
return this.displayName;
}

/**
* Updates the endpoint URL string.
*/
global void setUrl(String url) {
this.url = url;
}

/**
* @param displayName - Sets the display name for the URL entry. Use a meaningful name to help admins select the correct option.
*/
global void setDisplayName(String displayName) {
this.displayName = displayName;
}
}

```

An example implementation for the `VendorConfigProvider` apex interface is:

```nolang
/**
* Example implementation for providing multiple connector URL options. Replace placeholders like <CONNECTOR URL 1> with actual environment-specific endpoints.
* <CONNECTOR URL 1> represents the connector url value with the actual url. For example, if the connector url is http://example.com, set the value of CONNECTOR URL 1 to http://example.com.
* <CONNECTOR URL 1 DISPLAY NAME> represents the display name for connector url 1. For example, if the display name for connector url 1 is Emea, then set CONNECTOR URL 1 DISPLAY NAME to Emea.
* <LOGIN URL 1> represents the login url value with the actual url. For example, if the login url is http://login.example.com, set the value of LOGIN URL 1 to http://login.example.com.
* <LOGIN URL 1 DISPLAY NAME> represents the display name for login url 1. For example, if the display name for login url 1 is Emea Login, then set LOGIN URL 1 DISPLAY NAME to Emea Login.
*/
global class VendorConfigProviderService implements service_cloud_voice.VendorConfigProvider {

global service_cloud_voice.VendorConfigResponse getVendorConfigDetails(service_cloud_voice.VendorConfigRequest configRequest) {
service_cloud_voice.VendorUrl connectorUrl = new service_cloud_voice.VendorUrl('<CONNECTOR URL 1>', '<CONNECTOR URL 1 DISPLAY NAME>');
service_cloud_voice.VendorUrl loginUrl = new service_cloud_voice.VendorUrl('<LOGIN URL 1>', '<LOGIN URL 1 DISPLAY NAME>');
service_cloud_voice.VendorConfigInfo configInfo = new service_cloud_voice.VendorConfigInfo(connectorUrl, loginUrl);

// Create other similar objects for VendorConfigInfo with different connector and login urls, if needed.

List<service_cloud_voice.VendorConfigInfo> vendorConfigResponse = new List<service_cloud_voice.VendorConfigResponse>();
vendorConfigResponse.add(configInfo);

// Add other config info objects to the list in a similar manner.

return new service_cloud_voice.VendorConfigResponse(true, null, vendorConfigResponse);
}
}

```

Consider the following information before implementing the multiple connector URL feature:

-   The values of connector URL and login URL from the ConversationVendorInfo (CVI) are used as default values. If the admin doesn't select a connector URL, the CVI defaults are used.
-   Do not send the default CVI URLs in the Apex response to avoid duplicate entries.
-   If no login URL is provided in the Apex response or if you provide a VendorURL object with a null login URL, the default login URL from the CVI is used.
-   Connector URL is mandatory. If not provided in the response, or if VendorURL objects contain a null connector URL, the entry is ignored and isn't shown to the admin in the UI.

