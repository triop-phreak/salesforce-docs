---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a7757993d03fe6ccdda70daccb264088dcf8de8c56c8c3f16f370eba65402ad3
title: Managing the Request Queue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/files-android-managing.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/files-android-managing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bd2559d2a2e923231a6a7bee647b69b06c98ac33a54574c336f9d6b05c4f3a79
products:
  - Mobile App
---
# Managing the Request Queue

The `RestClient` class internally uses an instance of the `OkHttpClient` class to manage REST API requests. You can access underlying OkHttp objects directly to cancel pending requests. To manage a specific request, you can use the OkHttp `Call` object returned by the `RestClient.sendAsync()` Mobile SDK method.

## Example

The following examples show how to perform some common network operations with `OkHttpClient`.

- Common Imports

  - :
    ```java
    import okhttp3.Headers;
    import okhttp3.HttpUrl;
    import okhttp3.OkHttpClient;
    import okhttp3.Call;
    import okhttp3.Dispatcher;
    import okhttp3.Request;
    import okhttp3.RequestBody;
    import okhttp3.Response;
    ```

### Obtain the Current OkHttp Client Handle

To get the handle of the `OkHttpClient` that the current `RestClient` instance is using:

- Kotlin

  - :
    ```java
      var okClient = restClient.getOkHttpClient()
```


- Java

  - :
    ```java
      OkHttpClient okClient = restClient.getOkHttpClient();
```


### Obtain the OkHttp Dispatcher

- Kotlin

  - :
    ```java
      var dispatcher = restClient.getOkHttpClient().dispatcher()
```


- Java

  - :
    ```java
      Dispatcher dispatcher = restClient.getOkHttpClient().dispatcher();
```


### Cancel All Pending Calls

- Kotlin

  - :
    ```java
var dispatcher = restClient.getOkHttpClient().dispatcher()
dispatcher.cancelAll()
```


- Java

  - :
    ```java
Dispatcher dispatcher = restClient.getOkHttpClient().dispatcher();
                              dispatcher.cancelAll();
```


### Store the OkHttp Handle to a REST Request

- Kotlin

  - :
    ```java
      var call = restClient.sendAsync(restRequest, callback)
```


- Java

  - :
    ```java
      Call call = restClient.sendAsync(restRequest, callback);
```


### Cancel a Specific REST Request Using a Stored Handle

- Kotlin

  - :
    ```java
      var call = restClient.sendAsync(restRequest, callback)
```


- Java

  - :
    ```java
Call call = restClient.sendAsync(restRequest, callback);
                              ...
                              call.cancel();
```


For more information, see [square.github.io/okhttp/](http://square.github.io/okhttp/).

**See Also**

- [OkHttp: The Underlying Network Library](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/android-native-classes-wrappedrestrequest.md)
