---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1201bc02e4be2a3d8116eadfafdf485bc058cb4fd8b99894dbdf7279505c6251
title: Support More Time Zones
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_globalization_timezones.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_globalization_timezones.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ade2a1c509e40a8e9b9d36df91a3e5454edc2686af0eb242b96b9c766ac7a25
description: Maintain global data accuracy with support for all Internet Assigned Numbers Authority (IANA) canonical time zones. Get more precise regional mappings and standardized naming conventions across the platform, helping your users stay synchronized regardless of their location. The new time zone information is available automatically in your time zone settings. Previous time zone information remains available through Apex and APIs for backward compatibility.
products:
  - Cross Cloud
release: "262"
---
# Support More Time Zones

Maintain global data accuracy with support for all Internet Assigned Numbers Authority (IANA) canonical time zones. Get more precise regional mappings and standardized naming conventions across the platform, helping your users stay synchronized regardless of their location. The new time zone information is available automatically in your time zone settings. Previous time zone information remains available through Apex and APIs for backward compatibility.

**Where:** This change applies to Lightning Experience, Salesforce Classic, and the Salesforce mobile app in Group, Essentials, Starter Suite, Pro Suite, Professional, Enterprise, Performance, Unlimited, and Developer editions.

**Why:** These time zones have updates.

- **Global Administrative Support:** You can now use Coordinated Universal Time (Etc/UTC), which provide stable, unchanging offsets from Greenwich Mean Time for technical and administrative use. The administrative zones range from GMT-12:00 (Etc/GMT+12) to GMT+14:00 (Etc/GMT-14).
- **Argentina:** The Catamarca, Cordoba, Jujuy, and Mendoza time zones are organized under the America/Argentina path.
- **Chile:** Chile Summer Time is now available for the Coyhaique region.
- **Faroe Islands:** The spelling of the time zone identifier appears correctly as Faroe. Previously, it was Faeroe.
- **Greenland:** The location name for West Greenland Time is now Nuuk. Previously, it was Godthab.
- **Mexico:** The time zone for Chihuahua is now available in Central Standard Time. Ciudad Juarez now includes specific mappings for Mountain Standard Time and Mountain Daylight Time, and Ojinaga transitioned to Central Time.
- **Myanmar:** The primary city identifier is Yangon. Previously, it was Rangoon.
- **Pacific Islands:** The location identifier for the Phoenix Islands is now Kanton, and the name has been changed to Pohnpei, formerly Ponape.
- **United States:** To reflect its regional administration, the identifier for Louisville, Kentucky is now America/Kentucky/Louisville.

#### See Also

- [_Salesforce Help_: Supported Time Zones](https://help.salesforce.com/s/articleView?id=xcloud.admin_supported_timezone.htm&language=en_US)