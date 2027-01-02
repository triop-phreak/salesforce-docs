---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5d047a99ec0016e80987fc729e41c4e52151d5cbcf8815dcd3db0e940d1d5bb5
title: HidDevice
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-objects-hiddevice.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-hiddevice.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 80dad371907661c76305900ab87b895f8e627e3ef377318e5c5f0eb6cd4510af
products:
  - Service Cloud
---

# HidDevice

Represents a Human Interface Device (HID) such as a headset or speaker.

## Signature

`HidDevice`

## Fields

| Field     | Type   | Description                                | Required |
| --------- | ------ | ------------------------------------------ | -------- |
| productId | number | The USB product ID reported by the device. | Yes      |
| vendorId  | number | The USB vendor ID reported by the device.  | Yes      |
