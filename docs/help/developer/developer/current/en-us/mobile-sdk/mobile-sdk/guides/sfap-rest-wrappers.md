---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e4dbe73a10ae50aead31b65992e8f1c8a7b1d6a8493bf3ca4d40fafc43a9658
title: REST Wrappers for SFAP APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/sfap-rest-wrappers.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/sfap-rest-wrappers.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 258d4da34c3034ff81465b531bd589a879dfb51da5aaf892af27b990a3a28b14
products:
  - Mobile App
---
# REST Wrappers for SFAP APIs

We provide REST wrappers for [Salesforce API Platform (SFAP)](https://developer.salesforce.com/docs/ai/agentforce/guide/access-models-api-with-rest.html) endpoints, simplifying integration for developers. The REST wrappers automatically include the JSON Web Token (JWT) provided to the user at login with each SFAP request. Find these wrappers in the `SfapApiClient` class.

## Prerequisites

- Configure your external client app or connected app to issue JWT-based access tokens. Under **Security**, select **Issue JSON Web Token (JWT)-based access tokens for named users**. See [Create an External Client App](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/eca-create.md).
- Add the **Access the Salesforce API Platform** OAuth scope (`sfap_api`) to your external client app or connected app’s available OAuth scopes.
- If your app’s boot configuration explicitly lists OAuth scopes instead of requesting all configured scopes, include `sfap_api` in that list. See [Scope Parameter Values](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/oauth-scope-parameter-values.md).

## iOS

```swift
/// The generation ID from the SFAP `generations` endpoint
private var generationId: String? = nil

/**
 * Fetches generated text from the SFAP `generations` endpoint.
 */
private func generateText() async {
    do {
        guard
            let userAccountCurrent = UserAccountManager.shared.currentUserAccount,
            let restClient = RestClient.restClient(for: userAccountCurrent)
        else { return }

        let generationsResponseBody = try await SFapClient(
            apiHostName: "dev.api.salesforce.com",
            modelName: "sfdc_ai__DefaultGPT35Turbo",
            restClient: restClient
        ).fetchGeneratedText(
            "Tell me a story about an action movie hero with really cool hair."
        )

        self.generationId = generationsResponseBody.generation?.id
        print("SFAP_API-TESTS: \(String(describing: generationsResponseBody
        .generation?.generatedText))")
        print("SFAP_API-TESTS: \(String(describing: generationsResponseBody
        .sourceJson))")

        // Test submitting feedback for the generated text.
        await submitFeedback()
    } catch {
        SFSDKCoreLogger().e(
            SFapClient.self,
            message: "Cannot fetch generated text due to an error: '
            \(error.localizedDescription)'."
        )
    }
}

/**
 * Submits feedback for previously generated text to the SFAP `feedback`
 * endpoint.
 */
private func submitFeedback() async {
    do {
        guard
            let userAccountCurrent = UserAccountManager.shared.currentUserAccount,
            let restClient = RestClient.restClient(for: userAccountCurrent)
        else { return }

        let feedbackResponseBody = try await SFapClient(
            apiHostName: "dev.api.salesforce.com",
            restClient: restClient
        ).submitGeneratedTextFeedback(requestBody: FeedbackRequestBody(
            feedback: "GOOD",
            generationId: generationId
        ))

        print("SFAP_API-TESTS: \(String(describing: feedbackResponseBody.message))")
        print("SFAP_API-TESTS: \(String(describing: feedbackResponseBody.sourceJson))")
    } catch {
        SFSDKCoreLogger().e(
            SFapClient.self,
            message: "Cannot submit feedback due to an error: '
            \(error.localizedDescription)'."
        )
    }
}
```

## Android

```kotlin
// Region SFAP Testing

/** The generation ID from the SFAP `generations` endpoint */
private var generationId: String? = null

/**
 * Fetches generated text from the SFAP `generations` endpoint.
 * @return Job The Kotlin Coroutines Job running the fetch
 */
private fun generateText() = CoroutineScope(Dispatchers.Default).launch {
    runCatching {
        val generationsResponseBody = SfapApiClient(
            apiHostName = "dev.api.salesforce.com",
            modelName = "sfdc_ai__DefaultGPT35Turbo",
            restClient = client ?: return@launch
        ).fetchGeneratedText(
            "Tell me a story about an action movie hero with really cool hair."
        )

        generationId = generationsResponseBody.generation?.id
        Log.i("SFAP_API-TESTS", generationsResponseBody.generation?
        .generatedText ?: "")
        Log.i("SFAP_API-TESTS", generationsResponseBody.sourceJson ?: "")

        // Test submitting feedback for the generated text.
        submitFeedback()
    }.onFailure { throwable ->
        Log.e("App", "Cannot fetch generated text due to an error:
        '${throwable.message}'.")
    }
}

/**
 * Submits feedback for previously generated text to the SFAP `feedback`
 * endpoint.
 */
private fun submitFeedback() = CoroutineScope(Dispatchers.Default).launch {
    runCatching {
        val feedbackResponseBody = SfapApiClient(
            apiHostName = "dev.api.salesforce.com",
            restClient = client ?: return@launch
        ).submitGeneratedTextFeedback(
            requestBody = SfapApiFeedbackRequestBody(
                feedback = "GOOD",
                generationId = generationId
            )
        )

        Log.i("SFAP_API-TESTS", feedbackResponseBody.message ?: "")
        Log.i("SFAP_API-TESTS", feedbackResponseBody.sourceJson ?: "")
    }.onFailure { throwable ->
        Log.e("App", "Cannot submit feedback due to an error:
        '${throwable.message}'.")
    }
}
// endregion
```

## See Also

- [Access Models API with REST](https://developer.salesforce.com/docs/ai/agentforce/guide/access-models-api-with-rest.html)
- [Create an External Client App](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/eca-create.md)
- [Scope Parameter Values](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/oauth-scope-parameter-values.md)
