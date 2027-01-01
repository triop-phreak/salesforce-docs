---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e616a75648c09650ff134d16da520b34da9bbbc21fd8641763bc207dad26de9c
title: Apple News Publisher API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_applenews.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_applenews.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: baf555fe23df663e9dc69b61910f16a4debe2247af2396c01e27ca1aa1fd613d
description: Apple News Publisher places ads in Channels in the Apple News App on iPhone and iPad.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Apple News Publisher API Connector

Apple News Publisher places ads in Channels in the Apple News App on iPhone and iPad.

- Channel: Display
- Data Lag: 1 Day

## Prerequisites

- Access Token
- Certificate
- Private Key

To obtain the these credentials from the Apple News platform, go to the ‘API’ tab on the ‘Account’ page. Then, click Create Key to generate a new API Key. After a key has been created, you will receive a ZIP file containing an Access Token, a Certificate, and a Private Key. We recommend opening the files in a Text Editor and then copying and pasting the text as is, into the corresponding text boxes in our platform.

You can also use an existing API Key Name but note that in case you download an existing Key Name that has already been used, the existing Access Token, Certificate, and Private Key will expire. In such a case, you’ll have to replace the existing prerequisites in our platform with the updated ones.

## Details

The API connector retrieves Campaign Performance data including Line and Ad level data. The data includes Delivery, Conversion, and Video Measurements.

## QA Your Data

Apple News platform allows you to see the performance of Ads that are associated with a single Campaign in a single view. Our platform allows you to see the performance of Ads from different Campaigns in a single view. Therefore, when comparing your data between the platforms make sure that both of your views are filtered accordingly.