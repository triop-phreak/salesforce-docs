---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 248656ac458f392404d8bc56098aa520d26b8efff39019cf103b6ddd7532df81
title: Metadata
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/TMF620_outbound/metadata.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/metadata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0246eec6c4bf552cff1d1852366f27482ed66bee4d8496c09e3c2a61914fec9c
products:
  - Communications
---
# Metadata

Following metadata needs to be updated with named credentials name if the OOB integration named credential is not used for the authentication and end point details.

| MetaDataName                         | Description <br> <div style="width:290px"></div>                                                    | Default value             | Update values to following respectively<br> <div style="width:290px"></div>                                                                          |
| ------------------------------------ | --------------------------------------------------------------------------------------------------- | ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| TMForum620OutboundCredentials        | This is the named credientials metadata which stores the Named creds of the Mule endpoint.          | TMF620Outbound_2223_Comms | Update with the namedCredentials name which got created when deploying Mule<br>Ex : tmf_620_aswin_tmf620_product_catalog_outbound_api_Communications |
| TMForum620OutboundTargetSystems      | This is a comma separated string used to fetch the target system names a product to be published to | ARIA                      | External system name<br>Ex: Aria                                                                                                                     |
| TMForumProdOffer620OutboundExtension | This is the metadata used to fetch the entension URL for product offering.                          | api/offer/publishProduct  | The value needs to be updated with the extension URL for product Offering resource<br>Ex: api/publishProductOffer                                    |
| TMForumProdSpec620OutboundExtension  | This is the metadata used to fetch the URL endpoint for Product Specification.                      | api/spec/publishProduct   | The value needs to be updated with the extension URL for product Specification resource<br>Ex: api/publishProductSpecification                       |
