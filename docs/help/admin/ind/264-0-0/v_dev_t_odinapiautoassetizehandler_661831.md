---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e3df1bc9d623b86c229c645009d875a74873834c3d89701c49b1456d5d5b874
title: OdinAPIAutoAssetizeHandler
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_odinapiautoassetizehandler_661831.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_odinapiautoassetizehandler_661831.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a3713c5c78926b23b11ed7ad434dc54dfb77950415551e7f05c68e8533774b9
description: OdinAPIAutoAssetizeHandler is the default implementation supported by the OdinAPIHandler interface. It will always assetize a submitted order and can be used for CPQ testing.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# OdinAPIAutoAssetizeHandler

OdinAPIAutoAssetizeHandler is the default implementation supported by the OdinAPIHandler interface. It will always assetize a submitted order and can be used for CPQ testing.

OdinAPIAutoAssetizeHandler helps to maintain backward compatibility with releases prior to CME Winter '20, when the Check Status of the Cart API created assets.

For CME Winter '20 and later releases, OdinAPIAutoAssetizeHandler

interface helps you configure the behavior of these APIs:

- checkout API (Submit Order API) - Create assets.
- preValidate API - Calls SupplementalOrderService, which invokes the XOMSupplementalOrderLifeCycle interface and calls the interface XOMSupplementalOrderLifeCycle's preValidate method.
- unfreezeOrder API - Invokes XOMSupplementalOrderLifeCycle interface and calls the interface XOMSupplementalOrderLifeCycle's interface's Freeze Order and Unfreeze Order methods.