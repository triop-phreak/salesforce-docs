---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a4c8b589bd1da5fcec2b773a9bd5da5a6d997f52b2c30b9ca2d1b343f5e583fd
title: Mobile Prerequisites and Considerations for Workforce Scheduling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_mobile_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_mobile_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c0a349289b53a708c1ad771c28e86c1171b9d5e2963151105ba06396b30717d
description: Engineered for the modern mobile workforce, the Field Service mobile app delivers an all-in-one, offline-first experience.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Mobile Prerequisites and Considerations for Workforce Scheduling

Engineered for the modern mobile workforce, the Field Service mobile app delivers an all-in-one, offline-first experience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with: Workforce Scheduling</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

Before setting up the Field Service mobile app for Workforce Scheduling, familiarize yourself with these specifications, considerations, and setup prerequisites.

## Specifications for the Field Service Mobile App

Optimize your Field Service mobile app by following these technical specifications for peak performance and stability. These recommendations ensure prolonged usability and prevent common mobile device issues for organizations managing large mobile fleets.

- Android and iOS Requirements: For optimal performance, iOS devices should have 6 GB+ RAM and a 15 GB minimum of free storage, while Android devices require 8 GB+ RAM and 15 GB of free storage.
- Purchasing Strategy: Avoid entry-level devices with borderline specifications, as they can lead to higher support costs and lower productivity. Plan to refresh your device fleet every 3–4 years to keep up with evolving features like offline AI and Performance Priming.
- Field Usage Considerations: Devices must be evaluated for battery durability, thermal performance, and build quality (e.g., rugged, IP-rated) to withstand demanding field conditions.
- Support Policy: Salesforce provides a minimum of 6 months' advance notice before ending support for a mobile OS version. End of support means new app releases are no longer tested, and official fixes for issues specific to unsupported configurations will cease.

## Recommended and Minimum Device Requirements

To provide long-term stability, performance, and supportability of the Field Service mobile app, we define both recommended and minimum requirements for Android and iOS devices. These requirements serve as a guide for hardware purchases, support planning, and device lifecycle management.

Android Requirements   
| category | Recommended | Minimum Supported |
| --- | --- | --- |
| **Operating System** | Latest Android version provided by Google | Latest major Android version minus two (e.g., Android 14 if Android 16 is current) |
| **RAM** | 8 GB+ (with 3 GB available to app) | 5 GB minimum (with 2 GB available to app) |
| **CPU** | Snapdragon 700 series or better (Android only) | Snapdragon 600 series or equivalent |
| **Storage** | 15 GB free | 5 GB free (insufficient for high volume briefcase implementations) |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/images/icon_note.png)

Note Devices with 4 GB RAM or less are not supported and are prone to app crashes, memory issues, and degraded offline performance.

iOS Requirements   
| category | Recommended | Minimum Supported |
| --- | --- | --- |
| **Operating System** | Latest iOS version provided by Apple | Latest major iOS version minus one (e.g., iOS 17 if iOS 18 is current) |
| **Devices** | iPhone 16 or iPhone 13 Pro and later. iPad Air/Pro (6th gen) | iPhone 14 or iPhone 12 Pro and later. iPad Pro 4th gen or iPad 11th gen and later. |
| **Storage** | 15 GB free | 5 GB free (insufficient for high volume briefcase implementations) |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/images/icon_note.png)

Note iOS device performance depends heavily on available memory and battery health. Avoid older iPhones and iPads that cannot update to a currently supported OS.

To fully leverage the Field Service mobile app, it's essential to meet the recommended device requirements. While minimum specifications allow the app to run, they are not sufficient for optimal performance when using advanced features.

The recommended device requirements are crucial for:

- Priming 20,000+ records for offline use
- Capturing high-resolution images or videos
- Running AI-powered or augmented reality features

## Device Selection Guidance

Your mobile workers are on the move all day in challenging, real-world conditions, so their devices need to be tough. Choosing the right device is about more than just the price tag. While low-end models may seem like a good deal upfront, they often lead to performance issues and higher support costs in the long run. We recommend the following:

- **Prioritize Quality Over Price**. Invest in devices from reputable manufacturers. High-quality hardware offers better reliability, fewer support issues, and a longer life span, giving you a better return on your investment.
- **Look Beyond the Specs**. Don't just check the spec sheet. Evaluate devices on real-world performance attributes like battery durability for long shifts, rapid charging or interchangeable batteries, thermal performance to prevent overheating and component degradation, and a rugged build quality that can handle tough environments. Also consider the available accessories such as protective cases, secure mounts, and stylus input for enhanced usability and protection.
- **Plan Ahead**. Technology changes fast. To keep up with new features like offline AI and Performance Priming, plan to refresh your devices every 3–4 years.
- **Test Before You Buy**. Always test a small batch of devices with your team's actual workload before placing a large order. This helps you confirm how the devices perform with tasks like large data syncs, offline use, and long days in the field.

## Device Lifecycle and Support Policy

We support a wide range of hardware, but to keep bringing you the latest innovations, we occasionally have to update our platform requirements.

Support Schedule for Operating Systems

Android  
| Version | End of Support Date |
| --- | --- |
| Android 16 | n/a |
| Android 15 | September 3, 2027 |
| Android 14 | October 4, 2026 |
| Android 13 | August 15, 2025 |
| Android 12 | October 4, 2024 |
| Android 11 or earlier | September 8, 2023 |

iOS / iPadOS  
| Version | End of Support Date |
| --- | --- |
| iOS 26 / iPadOS 26 | n/a |
| iOS 18 / iPadOS 18 | September 16, 2026 |
| iOS 17 / iPadOS 17 | September 18, 2025 |
| iOS 16 / iPadOS 16 | September 12, 2024 |
| iOS 15 / iPadOS 15 or earlier | September 20, 2023 |

## Support Notification Policy

We provide at least six months' advance notice before ending support for a mobile OS version or device class. These notices are posted in this Help topic, the Salesforce Field Service Mobile Release Notes, and the [Field Service Mobile Trailblazer Community](https://trailhead.salesforce.com/trailblazer-community/topics/fieldservicemobileapp?sort=LAST_MODIFIED_DATE_DESC).

Once support ends, new app releases are no longer tested on unsupported devices or OS versions, and we do not provide official fixes for issues specific to these configurations. Compatibility may also be removed in future app updates. While we offer best-effort support during the transition, we strongly recommend migrating to supported hardware and software as soon as possible.

## Testing and Monitoring

Before a full rollout, test your devices to make sure they can handle the workload.

- Validate Performance: Use benchmarking tools like Geekbench or 3DMark to check memory and CPU load under real-world conditions. Watch how the app behaves during long sessions, when it’s in the background, or when handling workflows with large amounts of media.
- Check Your Settings: Make sure any constraints from your MDM (like memory limits or power-saving modes) aren't interfering with the app.
- Virtual and Managed Environments: If you're using managed profiles or kiosk mode, always validate performance within that specific environment. Double-check that any network filters or VPNs aren't causing delays or blocking syncs. Validate compatibility with Google Play Services, WebView version, and OS security patch level.

## Additional Considerations for Extreme Environments

Field technicians work in rugged, remote, and unpredictable places, so it's a good idea to think about how you can support their devices beyond the specs.

## Device Protection and Durability

- Rugged Cases: We strongly recommend using cases that are rated for MIL-STD-810H and IP68 standards to protect against drops, dust, and water.
- Thermal Management: In extreme heat or cold, consider using specialized cases to keep devices from overheating or shutting down. For example, thermal jackets with phase change materials can extend usable time outdoors.
- Fully Rugged Devices: For the toughest jobs, especially in industrial or outdoor settings, consider fully rugged tablets or phones from manufacturers like Panasonic Toughbook, Getac, or Sonim.

## Battery and Power

- External Batteries: Equip your team with high-capacity power banks (10,000–20,000 mAh+) to get through long shifts.
- Vehicle-Based Charging: Install charging stations in your vehicles using 12V adapters or integrated docks to keep devices charged during travel.

## Connectivity in Remote Areas

The Field Service mobile app is built for offline use, but a stable connection is still required periodically for syncing with Salesforce.

- Wi-Fi & Cellular: For the best results, use devices with dual SIM cards or carrier aggregation.
- Devices: Avoid devices that have known issues with handling weak signal transitions, such as switching from LTE to 5G.
- Satellite Connectivity: For extremely remote work, consider equipping vehicles with satellite internet services like Starlink Roam to enable background syncing, data uploads, and better scheduling capabilities where there's no mobile signal.

## Setup Prerequisites

Review these requirements prior to configuring the Field Service mobile app for Workforce Scheduling.

## Platform Availability

The Field Service mobile app for Workforce Scheduling is supported on iOS and Android. Mobile workers can download the apps directly from the Play Store and App Store and sign in using their standard Salesforce credentials.

## Licensing and Permissions

Logging in to the app requires a dedicated Field Service Mobile permission set license, which is independent of any Workforce Scheduling licenses. In addition, workers must be assigned the specific Workforce Scheduling licenses and permission sets relevant to their individual roles. Proper assignment ensures team members are visible on the schedule and can view their assigned tasks within the app. Ensure these licenses are available in your Salesforce environment prior to assigning them.

Contractor users follow a separate access path. If contractors or Experience Cloud users use the Field Service mobile app, plan Experience Cloud access before you assign licenses. Contractors who access Salesforce through Experience Cloud don't use the same license model as your internal mobile workers.

If you run Public Sector Solutions in Government Cloud, mobile data priming and related services run in Government Cloud. When you configure geolocation and offline access, account for Government Cloud data residency and location-tracking requirements.

After you assign access, confirm that a mobile worker can log in on iOS and see the **Schedule List**.

## Field Service Mobile Settings Location

Find mobile settings under **Service** | **Field Service**, not under Workforce Scheduling.

- **[Field Service Mobile App Limitations for Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_mobile_app_limitations.htm&release=264.0.0&type=5)**  
    Review constraints for barcode scanning, inventory, knowledge, appointments, and work orders in the Field Service mobile app.

#### See Also

- [Give Users Access to the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.mfs_perms_standard.htm&type=5&language=en_US)
- [Field Service Mobile App Limitations](https://help.salesforce.com/s/articleView?id=service.mfs_limits.htm&type=5&language=en_US)
- [Field Service Mobile App Updates](https://help.salesforce.com/s/articleView?id=service.mfs_updates_continuous_delivery.htm&type=5&language=en_US)