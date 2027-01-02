---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 293678fc0c5d238dbdaa6b235be641f27b7f2d8339c2acf70e4b2e7af1e88eb6
title: Considerations and Limitations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/capabilities/biometricsservice/use-biometricsservice-considerations.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-biometricsservice-considerations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea5030a632c4ed630c05600dff97324dc66863e1dbb4170a214fd58055c431e7
products:
  - Mobile App
---

# Considerations and Limitations

Consider these guidelines and limitations when developing features that use the BiometricsService API.

**Device Limitations**

BiometricsService doesn’t manage biometrics data and checking itself. Instead, it makes available certain biometrics capabilities of the underlying platform (Android or iOS) and hardware (phone or other mobile device). While the features provided by BiometricsService are the same across both platforms, they’re subject to some platform-specific quirks and minor differences.

**Development Considerations**

You can certainly develop the user experience for your component on a desktop or laptop development system. But be sure to test biometrics functionality on the physical devices on which you plan to deploy your Lightning app.

**BiometricsService Considerations**

BiometricsService is built on top of mobile operating system and device features. BiometricsService’s capabilities therefore depend on Android or iOS features, which are subject to change beyond our control. When mobile operating system features change, the behavior of BiometricsService can change without notice.
