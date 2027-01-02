---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 41dbca55200aff6ef3234e66e80d88c20ba9627dc54e6c0af4db6aad2953f513
title: describeMetadata()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/utility-calls/meta-describe.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/utility-calls/meta-describe.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6c323a132faee30221d4f1766a91949e25e6872202def257a72fc5636f5a02fd
products:
  - Salesforce Platform
---

# describeMetadata()

This call retrieves the metadata that describes your organization. This information includes Apex classes and triggers, custom objects, custom fields on standard objects, tab sets that define an app, and many other metadata types.

## Syntax



```java
 DescribeMetadataResult = metadataConnection.describeMetadata(double apiVersion);
```

## Arguments

### apiVersion

- **Type**: double
- **Description**: The API version for which you want metadata, for example, 68.0.

## Permissions

Your client application must be logged in with the Modify Metadata Through Metadata API Functions or Modify All Data permission.

**note:** If a user requires access to metadata but not to data, enable the [Modify Metadata Through Metadata API Functions](https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-metadata-perm.html) permission. Otherwise, enable the Modify All Data permission.

## Sample Code—Java



```java
public void describeMetadata() {
  try {
    double apiVersion = 21.0;
    // Assuming that the SOAP binding has already been established.
    DescribeMetadataResult res =
        metadataConnection.describeMetadata(apiVersion);
    StringBuffer sb = new StringBuffer();
    if (res != null && res.getMetadataObjects().length > 0) {
      for (DescribeMetadataObject obj : res.getMetadataObjects()) {
        sb.append("***************************************************\n");
        sb.append("XMLName: " + obj.getXmlName() + "\n");
        sb.append("DirName: " + obj.getDirectoryName() + "\n");
        sb.append("Suffix: " + obj.getSuffix() + "\n");
        sb.append("***************************************************\n");
      }
    } else {
      sb.append("Failed to obtain metadata types.");
    }
    System.out.println(sb.toString());
  } catch (ConnectionException ce) {
    ce.printStackTrace();
  }
}

```

## Response

[DescribeMetadataResult](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-describemeta-result.md)

## When to Use `describeMetadata()` and `describeValueType()`?

Use the `describeMetadata()` call to get high-level information about all the metadata types that are available for your organization, such as type names and file suffixes. Use the `describeValueType()` call to get granular information about a specific metadata type, such as fields contained within the type.
