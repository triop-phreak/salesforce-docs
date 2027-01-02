---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 49224e8666108413ffc5c1aa5874f8703f28be1605050791a17d2a04c3ea1ec8
title: Create Local Copy of a Shared Asset
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/create-local-copy-sharing.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/create-local-copy-sharing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8c7fddf59e39e26359f322fd5c412df1f6d5c176714bd0ce8a79899666c1f9b9
products:
  - Marketing Cloud Engagement
---
# Create Local Copy of a Shared Asset

To edit an existing asset locally, share the asset, then create a local copy. The original asset and local copy retain sharing properties that associate them with each other.

1.  Share an asset to a set of MIDs. In this example, the asset is shared with business units 333 and 555.

    ```
    {
     ...
     "sharingProperties" : {
         "sharedWith" : [ 333, 555 ],
         "sharingType" : "local"
     }
    }
    ```

2.  Retrieve the original asset using `GET /asset/v1/content/assets/{id}`.

3.  Create a new asset with the original asset's payload plus the sharingProperties using `POST /asset/v1/content/assets`.

    - `sharedFrom` is the asset ID of the original asset.

    - `sharedFromMID` is MID the asset came from.

      ```
      {
      ...
      "sharingProperties" : {
        "sharedFrom" : 12345,
        "sharedFromMID" : 333
      }
      }
      ```

4.  If you retrieve the original asset again, notice that the `sharingProperties` are updated with the local edit created by business unit 333. The read-only `localAssets` property stores the MID and asset ID for the local edit in the recipient MID.

    ```
    {
     "sharingProperties" : {
         "sharedWith" : [ 333, 555 ],
         "sharingType" : "local",
         "localAssets" : {
             "333" : "98765"
         }
     }
    }
    ```

    ## Related Items

    [Sharing](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/sharing.md)
