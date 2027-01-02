---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 777be77e3f245e79cd26cc9ee968586dbb5905096dac3e7471a4c74c2052d5d6
title: Tableau Mobile App Security Settings
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/mobile_security_settings-admin.md
canonical_url: https://help.tableau.com/current/online/en-us/mobile_security_settings-admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1a65f5e158fd30e8fdea77bfa2a96f95fdf481b27205b0b7f79d78c12bce841c
description: Configure Tableau Mobile app security settings for a Tableau Cloud site.
---
[Skip to main content](#main-content)

# Tableau Mobile App Security Settings

Adjust Tableau Cloud security policies for the Tableau Mobile app. These policies help keep your data secure by checking to see if mobile devices are compromised, and by limiting certain interactions with the Tableau Mobile app.

The policies apply to only the standard version of Tableau Mobile, not the MAM versions of the app. If you have deployed an MAM app, use the specific to Tableau Mobile, in addition to your MAM system’s settings, to secure the app.

## Security settings

Configure security settings for Tableau Mobile either on the site settings page for Tableau Cloud or using the REST API. For more information about the REST API, see [Mobile Settings Reference](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_mobile_settings.htm) in the Tableau REST API Help.

To access the site settings page:

1. Sign into your Tableau Cloud site as administrator.
2. From the navigation pane, select Settings.
3. Select the Mobile tab.

Starting in December 2022 settings related to mobile device security are available.

These settings include detecting the following conditions:

- Jailbreak Detection
    
    This setting is enabled by default at the Critical level and detects whether the app is running on a device that has been jailbroken or rooted.
- Malware Detection (Android devices only)
    
    This setting is enabled by default at the Critical level and detects whether the device has malware on it.
    
    > [!IMPORTANT]
    > 
    > In September 2025, Tableau Mobile retired support for the malware detection setting. The malware detection setting was removed from the Tableau Cloud settings page in September 2025 and from the Tableau Server settings page in Tableau Server version 2025.2.3. Any configuration of the malware detection setting on previous versions of Tableau Server has no effect on the Tableau Mobile app.
- Maximum Days Offline Without a Policy Refresh
    
    This setting is enabled by default at the Critical level with a default maximum of 14 days. It determines if the app can be used on a device that has been offline (and thus without a policy refresh) longer than the configured maximum.
- Prevent Debugging
    
    This setting is on by default and cannot be disabled. It detects whether the device has a debugger attached to it.
- Screen Sharing and Screenshots (Android devices only)
    
    This setting is enabled by default and determines whether a Tableau Mobile app user can share screenshots or use screen sharing with the app.

You can change the severity level for the Jailbreak Detection setting:

- **Warn**: Enforce the policy and if it fails, show a dismissible blocking message.
- **Error**: Enforce the policy and if it fails, show a blocking message until the issue is resolved.
- **Critical**: Enforce the policy and if it fails, show a blocking message and the app decides how to handle the logout/clear session through the providers. This is the default.