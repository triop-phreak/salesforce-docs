---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 11d75c752bb74fdf471c78bd5518d1bb2833efd4bb4313c7fe024e62575bf43d
title: Sample Property List Configuration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/salesforce1-mdm-plist.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/salesforce1-mdm-plist.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 35325bdbacf9e16524354083baae30666c1016c54adbe6fec68682060435e7b4
products:
  - Mobile App
---
# Sample Property List Configuration

**note:** Setting key-value pair assignments through a plist is only available on iOS.

One method of setting key-value pair assignments is through an XML property list, or plist. The plist contains the key-value pair assignments that an MDM provider sends to a mobile app to enforce security configurations.

Here's a sample configuration.


```nolang
<dict>
	<key>AppServiceHosts</key>
	<array>
		<string>host1</string>
		<string>host2</string>
	</array>
	<key>AppServiceHostLabels</key>
	<array>
		<string>Production</string>
		<string>Sandbox</string>
	</array>
	<key>RequireCertAuth</key>
	<true/>
	<key>ClearClipboardOnBackground</key>
	<false/>
	<key>OnlyShowAuthorizedHosts</key>
	<false/>
</dict>
```
