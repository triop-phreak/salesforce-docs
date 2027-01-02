---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aba81db3a5a35971e54d9d298c8e0fecbd1104b5117776b9d87eb843f658d79f
title: "OkHttp: The Underlying Network Library"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/android-native-classes-wrappedrestrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/android-native-classes-wrappedrestrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 687cf4c3cb80dfa0ec1136183e569a0bd4b01fed15fe814c6cb9ef02667dcb72
products:
  - Mobile App
---
# OkHttp: The Underlying Network Library

Beginning with Mobile SDK 4.2, the Android REST request system uses OkHttp (v3.2.0), an open-source external library from Square Open Source, as its underlying architecture. This library replaces the Google Volley library from past releases. As a result, Mobile SDK no longer defines the `WrappedRestRequest` class.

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

## Obtain the Current OkHttp Client Handle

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


## Obtain the OkHttp Dispatcher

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


## Cancel All Pending Calls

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


## Store the OkHttp Handle to a REST Request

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


## Cancel a Specific REST Request Using a Stored Handle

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
