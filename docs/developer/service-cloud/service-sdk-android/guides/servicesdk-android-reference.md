---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 195083964fc206b2cec55d8459ea208c269917687f51c8c8d9a970c41265c7a6
title: Reference Index
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-sdk-android/guides/servicesdk-android-reference.md
canonical_url: https://developer.salesforce.com/docs/service/service-sdk-android/guide/servicesdk-android-reference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bbcd9000113638da5e41184ce2a920e41f7055f8721424aa829f1341086c40a1
products:
  - Service Cloud
---

# Reference Index

A list of all classes, interfaces, methods, constants, and enums referenced from this developer's guide.

**important:** The legacy chat product is scheduled for retirement on February 14, 2026, and is in maintenance mode until then. During this phase, you can continue to use chat, but we no longer recommend that you implement new chat channels. To avoid service interruptions to your customers, migrate to [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5) before that date. Messaging offers many of the [chat features](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) that you love plus asynchronous conversations that can be picked back up at any time. Learn about chat retirement in [Help](https://help.salesforce.com/s/articleView?id=001790618&type=1).

## Chat Index

- [`AgentAvailabilityClient`](https://forcedotcom.github.io/ServiceSDK-Android/releases/chat/4.3.1/api/reference/com/salesforce/android/chat/core/AgentAvailabilityClient.html)
- [`AgentListener`](https://forcedotcom.github.io/ServiceSDK-Android/releases/chat/4.3.1/api/reference/com/salesforce/android/chat/core/AgentListener.html)
- [`AppEventList`](https://forcedotcom.github.io/ServiceSDK-Android/releases/chat/4.3.1/api/reference/com/salesforce/android/chat/core/model/AppEventList.html)
- [`AppLinkClickListener`](https://forcedotcom.github.io/ServiceSDK-Android/releases/chat/4.3.1/api/reference/com/salesforce/android/chat/ui/AppLinkClickListener.html)
- [`AvailabilityState`](https://forcedotcom.github.io/ServiceSDK-Android/releases/chat/4.3.1/api/reference/com/salesforce/android/chat/core/model/AvailabilityState.html)
- [`ChatAnalytics`](https://forcedotcom.github.io/ServiceSDK-Android/releases/chat/4.3.1/api/reference/com/salesforce/android/chat/core/ChatAnalytics.html)
- [`ChatClient`](https://forcedotcom.github.io/ServiceSDK-Android/releases/chat/4.3.1/api/reference/com/salesforce/android/chat/core/ChatClient.html)
  - [`addFileTransferRequestListener`](https://developer.salesforce.com/docs/service/service-sdk-android/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-Android/releases/chat/4.3.1/api/reference/com/salesforce/android/chat/core/ChatClient.html#addFileTransferRequestListener(com.salesforce.android.chat.core.FileTransferRequestListener)>)
- [`ChatConfiguration`](https://forcedotcom.github.io/ServiceSDK-Android/releases/chat/4.3.1/api/reference/com/salesforce/android/chat/core/ChatConfiguration.html)
  - [`ChatConfiguration.Builder`](https://forcedotcom.github.io/ServiceSDK-Android/releases/chat/4.3.1/api/reference/com/salesforce/android/chat/core/ChatConfiguration.Builder.html)
    - [`chatEntities`](https://developer.salesforce.com/docs/service/service-sdk-android/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-Android/releases/chat/4.3.1/api/reference/com/salesforce/android/chat/core/ChatConfiguration.Builder.html#chatEntities(java.util.List%3Ccom.salesforce.android.chat.core.model.ChatEntity%3E)>)
    - [`chatUserData`](https://developer.salesforce.com/docs/service/service-sdk-android/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-Android/releases/chat/4.3.1/api/reference/com/salesforce/android/chat/core/ChatConfiguration.Builder.html#chatUserData(com.salesforce.android.chat.core.model.ChatUserData...)>)
    - [`maximumWaitTime`](https://developer.salesforce.com/docs/service/service-sdk-android/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-Android/releases/chat/4.3.1/api/reference/com/salesforce/android/chat/ui/ChatUIConfiguration.Builder.html#maximumWaitTime(int)>)
    - [`minimumWaitTime`](https://developer.salesforce.com/docs/service/service-sdk-android/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-Android/releases/chat/4.3.1/api/reference/com/salesforce/android/chat/ui/ChatUIConfiguration.Builder.html#minimumWaitTime(int)>)
    - [`queueStyle`](https://developer.salesforce.com/docs/service/service-sdk-android/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-Android/releases/chat/4.3.1/api/reference/com/salesforce/android/chat/ui/ChatUIConfiguration.Builder.html#queueStyle(com.salesforce.android.chat.ui.model.QueueStyle)>)
- [`ChatCore`](https://forcedotcom.github.io/ServiceSDK-Android/releases/chat/4.3.1/api/reference/com/salesforce/android/chat/core/ChatCore.html)
- [`ChatEndReason`](https://forcedotcom.github.io/ServiceSDK-Android/releases/chat/4.3.1/api/reference/com/salesforce/android/chat/core/model/ChatEndReason.html)
- [`ChatEntity`](https://forcedotcom.github.io/ServiceSDK-Android/releases/chat/4.3.1/api/reference/com/salesforce/android/chat/core/model/ChatEntity.html)
- [`ChatEntityField`](https://forcedotcom.github.io/ServiceSDK-Android/releases/chat/4.3.1/api/reference/com/salesforce/android/chat/core/model/ChatEntityField.html)
- [`ChatEventListener`](https://forcedotcom.github.io/ServiceSDK-Android/releases/chat/4.3.1/api/reference/com/salesforce/android/chat/ui/ChatEventListener.html)
- [`ChatKnowledgeArticlePreviewClickListener`](https://forcedotcom.github.io/ServiceSDK-Android/releases/chat/4.3.1/api/reference/com/salesforce/android/chat/ui/ChatKnowledgeArticlePreviewClickListener.html)
- [`ChatKnowledgeArticlePreviewDataHelper`](https://forcedotcom.github.io/ServiceSDK-Android/releases/chat/4.3.1/api/reference/com/salesforce/android/chat/ui/ChatKnowledgeArticlePreviewDataHelper.html)
- [`ChatKnowledgeArticlePreviewDataProvider`](https://forcedotcom.github.io/ServiceSDK-Android/releases/chat/4.3.1/api/reference/com/salesforce/android/chat/ui/ChatKnowledgeArticlePreviewDataProvider.html)
- [`ChatSessionState`](https://forcedotcom.github.io/ServiceSDK-Android/releases/chat/4.3.1/api/reference/com/salesforce/android/chat/core/model/ChatSessionState.html)
- [`ChatUI`](https://forcedotcom.github.io/ServiceSDK-Android/releases/chat/4.3.1/api/reference/com/salesforce/android/chat/ui/ChatUI.html)
- [`ChatUIClient`](https://forcedotcom.github.io/ServiceSDK-Android/releases/chat/4.3.1/api/reference/com/salesforce/android/chat/ui/ChatUIClient.html)
- [`ChatUIConfiguration`](https://forcedotcom.github.io/ServiceSDK-Android/releases/chat/4.3.1/api/reference/com/salesforce/android/chat/ui/ChatUIConfiguration.html)
  - [`ChatUIConfiguration.Builder`](https://forcedotcom.github.io/ServiceSDK-Android/releases/chat/4.3.1/api/reference/com/salesforce/android/chat/ui/ChatUIConfiguration.Builder.html)
    - [`chatBotAvatar`](https://developer.salesforce.com/docs/service/service-sdk-android/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-Android/releases/chat/4.3.1/api/reference/com/salesforce/android/chat/ui/ChatUIConfiguration.Builder.html#chatBotAvatar(int)>)
    - [`enableChatBotBanner`](https://developer.salesforce.com/docs/service/service-sdk-android/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-Android/releases/chat/4.3.1/api/reference/com/salesforce/android/chat/ui/ChatUIConfiguration.Builder.html#enableChatBotBanner(int)>)
- [`ChatUserData`](https://forcedotcom.github.io/ServiceSDK-Android/releases/chat/4.3.1/api/reference/com/salesforce/android/chat/core/model/ChatUserData.html)
- [`FileTransferAssistant`](https://forcedotcom.github.io/ServiceSDK-Android/releases/chat/4.3.1/api/reference/com/salesforce/android/chat/core/FileTransferAssistant.html)
- [`FileTransferRequestListener`](https://forcedotcom.github.io/ServiceSDK-Android/releases/chat/4.3.1/api/reference/com/salesforce/android/chat/core/FileTransferRequestListener.html)
- [`FileTransferStatus`](https://forcedotcom.github.io/ServiceSDK-Android/releases/chat/4.3.1/api/reference/com/salesforce/android/chat/core/model/FileTransferStatus.html)
- [`PreChatPickListField`](https://forcedotcom.github.io/ServiceSDK-Android/releases/chat/4.3.1/api/reference/com/salesforce/android/chat/ui/model/PreChatPickListField.html)
- [`PreChatTextInputField`](https://forcedotcom.github.io/ServiceSDK-Android/releases/chat/4.3.1/api/reference/com/salesforce/android/chat/ui/model/PreChatTextInputField.html)
- [`QueueListener`](https://forcedotcom.github.io/ServiceSDK-Android/releases/chat/4.3.1/api/reference/com/salesforce/android/chat/core/QueueListener.html)
- [`SessionInfoListener`](https://forcedotcom.github.io/ServiceSDK-Android/releases/chat/4.3.1/api/reference/com/salesforce/android/chat/core/SessionInfoListener.html)
- [`SessionStateListener`](https://forcedotcom.github.io/ServiceSDK-Android/releases/chat/4.3.1/api/reference/com/salesforce/android/chat/core/SessionStateListener.html)

## Common Index

- [`Async`](https://forcedotcom.github.io/ServiceSDK-Android/releases/common/8.0.5/api/reference/com/salesforce/android/service/common/utilities/control/Async.html)\*\*\*\*
- [`AuthenticatedUser`](https://forcedotcom.github.io/ServiceSDK-Android/releases/common/8.0.5/api/reference/com/salesforce/android/service/common/http/AuthenticatedUser.html)
- [`AuthTokenProvider`](https://forcedotcom.github.io/ServiceSDK-Android/releases/common/8.0.5/api/reference/com/salesforce/android/service/common/http/AuthTokenProvider.html)
- [`PushNotificationListener`](https://forcedotcom.github.io/ServiceSDK-Android/releases/common/8.0.5/api/reference/com/salesforce/android/connectedapp/PushNotificationListener.html)
  - [`onPushNotificationReceived`](https://developer.salesforce.com/docs/service/service-sdk-android/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-Android/releases/common/8.0.5/api/reference/com/salesforce/android/connectedapp/PushNotificationListener.html#onPushNotificationReceived(android.os.Bundle)>)
- [`SalesforceConnectedApp`](https://forcedotcom.github.io/ServiceSDK-Android/releases/common/8.0.5/api/reference/com/salesforce/android/connectedapp/SalesforceConnectedApp.html)
- [`ServiceAnalytics`](https://forcedotcom.github.io/ServiceSDK-Android/releases/common/8.0.5/api/reference/com/salesforce/android/service/common/analytics/ServiceAnalytics.html)
- [`ServiceAnalyticsListener`](https://forcedotcom.github.io/ServiceSDK-Android/releases/common/8.0.5/api/reference/com/salesforce/android/service/common/analytics/ServiceAnalyticsListener.html)
- [`ServiceLogging`](https://forcedotcom.github.io/ServiceSDK-Android/releases/common/8.0.5/api/reference/com/salesforce/android/service/common/utilities/logging/ServiceLogging.html)
  - [`addSink`](https://developer.salesforce.com/docs/service/service-sdk-android/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-Android/releases/common/8.0.5/api/reference/com/salesforce/android/service/common/utilities/logging/ServiceLogging.html#addSink(com.salesforce.android.service.common.utilities.logging.ServiceLoggingSink)>)
  - [`setLogLevel`](https://developer.salesforce.com/docs/service/service-sdk-android/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-Android/releases/common/8.0.5/api/reference/com/salesforce/android/service/common/utilities/logging/ServiceLogging.html#setLogLevel(int)>)
- [`ServiceLoggingSink`](https://forcedotcom.github.io/ServiceSDK-Android/releases/common/8.0.5/api/reference/com/salesforce/android/service/common/utilities/logging/ServiceLoggingSink.html)

## Resource Files

- [Chat String Resources](https://forcedotcom.github.io/ServiceSDK-Android/releases/chat/4.1.1/api/reference/doc-files/resource_overrides.html#Strings)
- [Common String Resources](https://forcedotcom.github.io/ServiceSDK-Android/releases/common/8.0.2/api/reference/doc-files/resource_overrides.html#Strings)

## Deprecated APIs

- [`ArticleSummary`](https://forcedotcom.github.io/ServiceSDK-Android/releases/knowledge/4.3.6/api/reference/com/salesforce/android/knowledge/core/model/ArticleSummary.html)
  - [`getArticleId`](https://developer.salesforce.com/docs/service/service-sdk-android/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-Android/releases/knowledge/4.3.6/api/reference/com/salesforce/android/knowledge/core/model/ArticleSummary.html#getArticleId()>)
  - [`getArticleNumber`](https://developer.salesforce.com/docs/service/service-sdk-android/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-Android/releases/knowledge/4.3.6/api/reference/com/salesforce/android/knowledge/core/model/ArticleSummary.html#getArticleNumber()>)
- [`DataCategorySummary`](https://forcedotcom.github.io/ServiceSDK-Android/releases/knowledge/4.3.6/api/reference/com/salesforce/android/knowledge/core/model/DataCategorySummary.html)
  - [`getName`](https://developer.salesforce.com/docs/service/service-sdk-android/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-Android/releases/knowledge/4.3.6/api/reference/com/salesforce/android/knowledge/core/model/DataCategorySummary.html#getName()>)
- [`KnowledgeClient`](https://forcedotcom.github.io/ServiceSDK-Android/releases/knowledge/4.3.6/api/reference/com/salesforce/android/knowledge/core/KnowledgeClient.html)
- [`KnowledgeConfiguration`](https://forcedotcom.github.io/ServiceSDK-Android/releases/knowledge/4.3.6/api/reference/com/salesforce/android/knowledge/core/KnowledgeConfiguration.html)
  - [`KnowledgeConfiguration.Builder`](https://forcedotcom.github.io/ServiceSDK-Android/releases/knowledge/4.3.6/api/reference/com/salesforce/android/knowledge/core/KnowledgeConfiguration.Builder.html)
    - [`offlineResourceConfig`](https://developer.salesforce.com/docs/service/service-sdk-android/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-Android/releases/knowledge/4.3.6/api/reference/com/salesforce/android/knowledge/core/KnowledgeConfiguration.Builder.html#offlineResourceConfig(com.salesforce.android.knowledge.core.offline.OfflineResourceConfig)>)
- [`KnowledgeCore`](https://forcedotcom.github.io/ServiceSDK-Android/releases/knowledge/4.3.6/api/reference/com/salesforce/android/knowledge/core/KnowledgeCore.html)
  - [`deleteCache`](https://developer.salesforce.com/docs/service/service-sdk-android/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-Android/releases/knowledge/4.3.6/api/reference/com/salesforce/android/knowledge/core/KnowledgeCore.html#deleteCache(android.content.Context)>)
- [`KnowledgeCssProvider`](https://forcedotcom.github.io/ServiceSDK-Android/releases/knowledge/4.3.6/api/reference/com/salesforce/android/knowledge/ui/KnowledgeCssProvider.html)
- [`KnowledgeImageProvider`](https://forcedotcom.github.io/ServiceSDK-Android/releases/knowledge/4.3.6/api/reference/com/salesforce/android/knowledge/ui/KnowledgeImageProvider.html)
  - [`getImageForArticle`](https://developer.salesforce.com/docs/service/service-sdk-android/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-Android/releases/knowledge/4.3.6/api/reference/com/salesforce/android/knowledge/ui/KnowledgeImageProvider.html#getImageForArticle(android.content.Context,%20com.salesforce.android.knowledge.core.model.ArticleSummary)>)
  - [`getImageForDataCategory`](https://developer.salesforce.com/docs/service/service-sdk-android/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-Android/releases/knowledge/4.3.6/api/reference/com/salesforce/android/knowledge/ui/KnowledgeImageProvider.html#getImageForDataCategory(android.content.Context,%20com.salesforce.android.knowledge.core.model.DataCategorySummary)>)
- [`KnowledgeJsProvider`](https://forcedotcom.github.io/ServiceSDK-Android/releases/knowledge/4.3.6/api/reference/com/salesforce/android/knowledge/ui/KnowledgeJsProvider.html)
- [`KnowledgeUI`](https://forcedotcom.github.io/ServiceSDK-Android/releases/knowledge/4.3.6/api/reference/com/salesforce/android/knowledge/ui/KnowledgeUI.html)
  - [`configure`](https://developer.salesforce.com/docs/service/service-sdk-android/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-Android/releases/knowledge/4.3.6/api/reference/com/salesforce/android/knowledge/ui/KnowledgeUI.html#configure(com.salesforce.android.knowledge.ui.KnowledgeUIConfiguration)>)
  - [`createClient`](https://developer.salesforce.com/docs/service/service-sdk-android/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-Android/releases/knowledge/4.3.6/api/reference/com/salesforce/android/knowledge/ui/KnowledgeUI.html#createClient(android.content.Context)>)
- [`KnowledgeUIClient`](https://forcedotcom.github.io/ServiceSDK-Android/releases/knowledge/4.3.6/api/reference/com/salesforce/android/knowledge/ui/KnowledgeUIClient.html)
  - [`KnowledgeUIClient.OnCloseListener`](https://forcedotcom.github.io/ServiceSDK-Android/releases/knowledge/4.3.6/api/reference/com/salesforce/android/knowledge/ui/KnowledgeUIClient.OnCloseListener.html)
  - [`launchHome`](https://developer.salesforce.com/docs/service/service-sdk-android/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-Android/releases/knowledge/4.3.6/api/reference/com/salesforce/android/knowledge/ui/KnowledgeUIClient.html#launchHome(android.app.Activity)>)
  - [`setOnCloseListener`](https://developer.salesforce.com/docs/service/service-sdk-android/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-Android/releases/knowledge/4.3.6/api/reference/com/salesforce/android/knowledge/ui/KnowledgeUIClient.html#setOnCloseListener(com.salesforce.android.knowledge.ui.KnowledgeUIClient.OnCloseListener)>)
- [`KnowledgeUIAnalytics`](https://forcedotcom.github.io/ServiceSDK-Android/releases/knowledge/4.3.6/api/reference/com/salesforce/android/knowledge/ui/KnowledgeUIAnalytics.html)
- [`KnowledgeUIConfiguration`](https://forcedotcom.github.io/ServiceSDK-Android/releases/knowledge/4.3.6/api/reference/com/salesforce/android/knowledge/ui/KnowledgeUIConfiguration.html)
- [`KnowledgeViewAddition`](https://forcedotcom.github.io/ServiceSDK-Android/releases/knowledge/4.3.6/api/reference/com/salesforce/android/knowledge/ui/KnowledgeViewAddition.html)
  - [`createView`](https://developer.salesforce.com/docs/service/service-sdk-android/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-Android/releases/knowledge/4.3.6/api/reference/com/salesforce/android/knowledge/ui/KnowledgeViewAddition.html#createView(android.view.ViewGroup%2C%20android.content.Context)>)
  - [`getEnterAnimator`](https://developer.salesforce.com/docs/service/service-sdk-android/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-Android/releases/knowledge/4.3.6/api/reference/com/salesforce/android/knowledge/ui/KnowledgeViewAddition.html#getEnterAnimator(android.view.View)>)
  - [`getExitAnimator`](https://developer.salesforce.com/docs/service/service-sdk-android/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-Android/releases/knowledge/4.3.6/api/reference/com/salesforce/android/knowledge/ui/KnowledgeViewAddition.html#getExitAnimator(android.view.View)>)
  - [`initView`](https://developer.salesforce.com/docs/service/service-sdk-android/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-Android/releases/knowledge/4.3.6/api/reference/com/salesforce/android/knowledge/ui/KnowledgeViewAddition.html#initView(android.view.View%2C%20boolean)>)
  - [`visibleFor`](https://developer.salesforce.com/docs/service/service-sdk-android/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-Android/releases/knowledge/4.3.6/api/reference/com/salesforce/android/knowledge/ui/KnowledgeViewAddition.html#visibleFor(com.salesforce.android.knowledge.ui.KnowledgeScene)>)
- [`OfflineResourceConfig`](https://forcedotcom.github.io/ServiceSDK-Android/releases/knowledge/4.3.6/api/reference/com/salesforce/android/knowledge/core/offline/OfflineResourceConfig.html)

- [`CaseClient`](https://forcedotcom.github.io/ServiceSDK-Android/releases/case/4.2.7/api/reference/com/salesforce/android/cases/core/CaseClient.html)
  - [`clearCache`](https://developer.salesforce.com/docs/service/service-sdk-android/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-Android/releases/case/4.2.7/api/reference/com/salesforce/android/cases/core/CaseClient.html#clearCache()>)
- [`CaseClientCallbacks`](https://forcedotcom.github.io/ServiceSDK-Android/releases/case/4.2.7/api/reference/com/salesforce/android/cases/core/CaseClientCallbacks.html)
  - [`getHiddenFields`](https://developer.salesforce.com/docs/service/service-sdk-android/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-Android/releases/case/4.2.7/api/reference/com/salesforce/android/cases/core/CaseClientCallbacks.html#getHiddenFields()>)
- [`CaseConfiguration`](https://forcedotcom.github.io/ServiceSDK-Android/releases/case/4.2.7/api/reference/com/salesforce/android/cases/core/CaseConfiguration.html)
  - [`CaseConfiguration.Builder`](https://forcedotcom.github.io/ServiceSDK-Android/releases/case/4.2.7/api/reference/com/salesforce/android/cases/core/CaseConfiguration.Builder.html)
    - [`caseListName`](https://developer.salesforce.com/docs/service/service-sdk-android/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-Android/releases/case/4.2.7/api/reference/com/salesforce/android/cases/core/CaseConfiguration.Builder.html#caseListName(java.lang.String)>)
    - [`enablePush`](https://developer.salesforce.com/docs/service/service-sdk-android/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-Android/releases/case/4.2.7/api/reference/com/salesforce/android/cases/core/CaseConfiguration.Builder.html#enablePush()>)
- [`CasesUIAnalytics`](https://forcedotcom.github.io/ServiceSDK-Android/releases/case/4.2.7/api/reference/com/salesforce/android/cases/ui/CasesUIAnalytics.html)
- [`CaseUI`](https://forcedotcom.github.io/ServiceSDK-Android/releases/case/4.2.7/api/reference/com/salesforce/android/cases/ui/CaseUI.html)
- [`CaseUIClient`](https://forcedotcom.github.io/ServiceSDK-Android/releases/case/4.2.7/api/reference/com/salesforce/android/cases/ui/CaseUIClient.html)
  - [`getCoreClient`](https://developer.salesforce.com/docs/service/service-sdk-android/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-Android/releases/case/4.2.7/api/reference/com/salesforce/android/cases/ui/CaseUIClient.html#getCoreClient()>)
  - [`launch`](https://developer.salesforce.com/docs/service/service-sdk-android/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-Android/releases/case/4.2.7/api/reference/com/salesforce/android/cases/ui/CaseUIClient.html#launch(android.content.Context)>)
  - [`launchCaseList`](https://developer.salesforce.com/docs/service/service-sdk-android/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-Android/releases/case/4.2.7/api/reference/com/salesforce/android/cases/ui/CaseUIClient.html#launchCaseList(android.content.Context)>)
  - [`launchCasePublisher`](https://developer.salesforce.com/docs/service/service-sdk-android/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-Android/releases/case/4.2.7/api/reference/com/salesforce/android/cases/ui/CaseUIClient.html#launchCasePublisher(android.content.Context)>)
- [`CaseUIConfiguration`](https://forcedotcom.github.io/ServiceSDK-Android/releases/case/4.2.7/api/reference/com/salesforce/android/cases/ui/CaseUIConfiguration.html)

- [`AudioStats`](https://forcedotcom.github.io/ServiceSDK-Android/releases/sos/4.0.9/api/reference/com/salesforce/android/sos/api/AudioStats.html)
- [`AutoCompleteTextView`](https://forcedotcom.github.io/ServiceSDK-Android/releases/sos/4.0.9/api/reference/com/salesforce/android/sos/maskview/AutoCompleteTextView.html)
- [`EditText`](https://forcedotcom.github.io/ServiceSDK-Android/releases/sos/4.0.9/api/reference/com/salesforce/android/sos/maskview/EditText.html)
- [`SosAvailability`](https://forcedotcom.github.io/ServiceSDK-Android/releases/sos/4.0.9/api/reference/com/salesforce/android/sos/api/SosAvailability.html)
  - [`SosAvailability.Listener`](https://forcedotcom.github.io/ServiceSDK-Android/releases/sos/4.0.9/api/reference/com/salesforce/android/sos/api/SosAvailability.Listener.html)
- [`SosAVListener`](https://forcedotcom.github.io/ServiceSDK-Android/releases/sos/4.0.9/api/reference/com/salesforce/android/sos/api/SosAVListener.html)
- [`SosMaskedField`](https://forcedotcom.github.io/ServiceSDK-Android/releases/sos/4.0.9/api/reference/com/salesforce/android/sos/maskview/SosMaskedField.html)
  - [`setMask`](https://developer.salesforce.com/docs/service/service-sdk-android/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-Android/releases/sos/4.0.9/api/reference/com/salesforce/android/sos/maskview/SosMaskedField.html#setMask(android.graphics.drawable.Drawable)>)
  - [`showMask`](https://developer.salesforce.com/docs/service/service-sdk-android/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-Android/releases/sos/4.0.9/api/reference/com/salesforce/android/sos/maskview/SosMaskedField.html#showMask(boolean)>)
  - [`useFocusMasking`](https://developer.salesforce.com/docs/service/service-sdk-android/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-Android/releases/sos/4.0.9/api/reference/com/salesforce/android/sos/maskview/SosMaskedField.html#useFocusMasking(boolean)>)
- [`MultiAutoCompleteTextView`](https://forcedotcom.github.io/ServiceSDK-Android/releases/sos/4.0.9/api/reference/com/salesforce/android/sos/maskview/MultiAutoCompleteTextView.html)
- [`Sos`](https://forcedotcom.github.io/ServiceSDK-Android/releases/sos/4.0.9/api/reference/com/salesforce/android/sos/api/Sos.html)
  - [`hideKeyboard`](https://developer.salesforce.com/docs/service/service-sdk-android/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-Android/releases/sos/4.0.9/api/reference/com/salesforce/android/sos/api/Sos.html#hideKeyboard()>)
  - [`getHoldState`](https://developer.salesforce.com/docs/service/service-sdk-android/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-Android/releases/sos/4.0.9/api/reference/com/salesforce/android/sos/api/Sos.html#getHoldState()>)
  - [`getState`](https://developer.salesforce.com/docs/service/service-sdk-android/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-Android/releases/sos/4.0.9/api/reference/com/salesforce/android/sos/api/Sos.html#getState()>)
  - [`Sos.SessionBuilder`](https://forcedotcom.github.io/ServiceSDK-Android/releases/sos/4.0.9/api/reference/com/salesforce/android/sos/api/Sos.SessionBuilder.html)
    - [`start`](https://developer.salesforce.com/docs/service/service-sdk-android/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-Android/releases/sos/4.0.9/api/reference/com/salesforce/android/sos/api/Sos.SessionBuilder.html#start(android.app.Activity)>)
  - [`showKeyboard`](https://developer.salesforce.com/docs/service/service-sdk-android/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-Android/releases/sos/4.0.9/api/reference/com/salesforce/android/sos/api/Sos.html#showKeyboard(android.graphics.Rect)>)
- [`SosConfiguration`](https://forcedotcom.github.io/ServiceSDK-Android/releases/sos/4.0.9/api/reference/com/salesforce/android/sos/api/SosConfiguration.html)
  - [`SosConfiguration.Builder`](https://forcedotcom.github.io/ServiceSDK-Android/releases/sos/4.0.9/api/reference/com/salesforce/android/sos/api/SosConfiguration.Builder.html)
    - [`connectingUi`](https://developer.salesforce.com/docs/service/service-sdk-android/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-Android/releases/sos/4.0.9/api/reference/com/salesforce/android/sos/api/SosConfiguration.Builder.html#connectingUi(boolean)>)
    - [`disableToasts`](https://developer.salesforce.com/docs/service/service-sdk-android/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-Android/releases/sos/4.0.9/api/reference/com/salesforce/android/sos/api/SosConfiguration.Builder.html#disableToasts(java.util.EnumSet%3Ccom.salesforce.android.sos.api.SosToast%3E)>)
- [`SosConnectionListener`](https://forcedotcom.github.io/ServiceSDK-Android/releases/sos/4.0.9/api/reference/com/salesforce/android/sos/api/SosConnectionListener.html)
- [`SosHoldListener`](https://forcedotcom.github.io/ServiceSDK-Android/releases/sos/4.0.9/api/reference/com/salesforce/android/sos/api/SosHoldListener.html)
- [`SosListener`](https://forcedotcom.github.io/ServiceSDK-Android/releases/sos/4.0.9/api/reference/com/salesforce/android/sos/api/SosListener.html)
- [`SosMaskingListener`](https://forcedotcom.github.io/ServiceSDK-Android/releases/sos/4.0.9/api/reference/com/salesforce/android/sos/api/SosMaskingListener.html)
- [`SosNetworkStatsListener`](https://forcedotcom.github.io/ServiceSDK-Android/releases/sos/4.0.9/api/reference/com/salesforce/android/sos/api/SosNetworkStatsListener.html)
- [`SosNetworkTestListener`](https://forcedotcom.github.io/ServiceSDK-Android/releases/sos/4.0.9/api/reference/com/salesforce/android/sos/api/SosNetworkTestListener.html)
- [`SosOptions`](https://forcedotcom.github.io/ServiceSDK-Android/releases/sos/4.0.9/api/reference/com/salesforce/android/sos/api/SosOptions.html)
- [`SosShareTypeListener`](https://forcedotcom.github.io/ServiceSDK-Android/releases/sos/4.0.9/api/reference/com/salesforce/android/sos/api/SosShareTypeListener.html)
- [`SosState`](https://forcedotcom.github.io/ServiceSDK-Android/releases/sos/4.0.9/api/reference/com/salesforce/android/sos/api/SosState.html)
- [`SosToast`](https://forcedotcom.github.io/ServiceSDK-Android/releases/sos/4.0.9/api/reference/com/salesforce/android/sos/api/SosToast.html)
- [`TextView`](https://forcedotcom.github.io/ServiceSDK-Android/releases/sos/4.0.9/api/reference/com/salesforce/android/sos/maskview/TextView.html)
- [`VideoStats`](https://forcedotcom.github.io/ServiceSDK-Android/releases/sos/4.0.9/api/reference/com/salesforce/android/sos/api/VideoStats.html)
- [`View`](https://forcedotcom.github.io/ServiceSDK-Android/releases/sos/4.0.9/api/reference/com/salesforce/android/sos/maskview/View.html)

- [Knowledge String Resources](https://forcedotcom.github.io/ServiceSDK-Android/releases/knowledge/4.3.4/api/reference/doc-files/resource_overrides.html#Strings)
- [Case Management String Resources](https://forcedotcom.github.io/ServiceSDK-Android/releases/case/4.2.4/api/reference/doc-files/resource_overrides.html#Strings)
- [SOS String Resources](https://forcedotcom.github.io/ServiceSDK-Android/releases/sos/4.0.9/api/reference/doc-files/resource_overrides.html#Strings)
