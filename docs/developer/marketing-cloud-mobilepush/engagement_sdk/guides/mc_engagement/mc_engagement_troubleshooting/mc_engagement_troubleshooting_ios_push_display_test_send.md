---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ef977b385a721a1ac6c3bf6d67dde09a7b70d3ab80fa2f08c16500b00c0be695
title: Send a Test Push
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_troubleshooting/mc_engagement_troubleshooting_ios_push_display_test_send.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_troubleshooting_ios_push_display_test_send.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ed448af6b42eb3e4f422b50521d164a962ed9b8c1f7717807cddde98a187120
products:
  - Marketing Cloud Engagement
---
# Send a Test Push

To test whether your app can receive a push directly from the Apple Push Notification service (APNs), follow these steps.

1. Get the push token from the SDK by calling the `deviceToken` method and send the result to yourself via email, alert, or another method. These code examples show how to call the `deviceToken` method.


**SDK v10+**


   For SDK version 10 or later, use this code:

   ```swift
   PushFeature.requestSdk { pushFeature in
     print(pushFeature?.deviceToken() ?? "error: no token - was UIApplication.shared.registerForRemoteNotifications() called?")
   }
   ```


**SDK v8**


   For SDK version 8, use this code:

   ```swift
   print(SFMCSdk.mp.deviceToken() ?? "error: no token - was UIApplication.shared.registerForRemoteNotifications() called?")
   ```


**SDK v7**


   For SDK version 7, use this code:

   ```swift
   print(MarketingCloudSDK.sharedInstance().sfmc_deviceToken() ?? "error: no token - was UIApplication.shared.registerForRemoteNotifications() called?")
   ```



2. Trigger the APNs API directly from the command line by running a bash script. The script you run depends on whether your app uses a .p8 key or a .p12 certificate.


**.p8 Key**

   **note:** This bash script points to the `development` APNs service by default. To trigger push from the APNs production server, change the value of the `endpoint` variable to `https://api.push.apple.com`.

   ```bash
   #!/bin/bash

   # To get curl with HTTP/2 and openssl with ECDSA: run 'brew install curl-openssl'
   curl=/usr/local/opt/curl/bin/curl
   openssl=/usr/local/opt/openssl/bin/openssl

   --------------------------------------------------------------------------

   deviceToken=YOUR_PUSH_TOKEN
   authKey=PATH_TO_YOUR_P8_FILE
   authKeyId=KEY_ID_FOR_YOUR_P8_FILE
   teamId=YOUR_TEAM_ID
   bundleId=YOUR_BUNDLE_ID
   endpoint=https://api.development.push.apple.com

   read -r -d '' payload <<-'EOF'
   {
   "aps": {
       "badge": 1,
       "alert": {
           "title": "TEST_PUSH_TITLE",
           "subtitle": "TEST_PUSH_SUBTITLE",
           "body": "TEST_PUSH_BODY"
       },
       "_sid": "SFMC"
   }
   }
   EOF

   # --------------------------------------------------------------------------

   base64() {
   $openssl base64 -e -A | tr -- '+/' '-_' | tr -d =
   }

   sign() {
   printf "$1"| $openssl dgst -binary -sha256 -sign "$authKey" | base64
   }

   time=$(date +%s)
   header=$(printf '{ "alg": "ES256", "kid": "%s" }' "$authKeyId" | base64)
   claims=$(printf '{ "iss": "%s", "iat": %d }' "$teamId" "$time" | base64)
   jwt="$header.$claims.$(sign $header.$claims)"

   $curl --verbose \
   --header "content-type: application/json" \
   --header "authorization: bearer $jwt" \
   --header "apns-topic: $bundleId" \
   --data "$payload" \
   $endpoint/3/device/$deviceToken
   ```


**.p12 Certificate**


   ```bash
   #!/bin/sh

   export DEVICE_TOKEN=YOUR_PUSH_TOKEN
   export BUNDLE_ID=YOUR_APP_BUNDLE_ID
   export CERT_PATH=PATH_TO_YOUR_P12_FILE
   export CERT_PASSWORD=PASSWORD_FOR_YOUR_P12_FILE

   # sent your endpoint to prod or sandbox
   # sandbox MUST use a development push certificate
   # sandbox MUST use a push token from a debugging build of your app (run from
   # Xcode to a connected device)
   export ENDPOINT=https://api.push.apple.com/3/device
   #export ENDPOINT=https://api.sandbox.push.apple.com/3/device

   curl -v \
   -d '{"_m": "TEST_MESSAGE_ID", "aps": {"alert": {"body": "TEST_PUSH_BODY", "title": "TEST_PUSH_TITLE", "subtitle": "TEST_PUSH_SUBTITLE"},"_sid": "SFMC"}}' \
   -H "apns-topic: ${BUNDLE_ID}" \
   --http2 \
   --cert ${CERT_PATH}:${CERT_PASSWORD} \
   --cert-type P12 \
   ${ENDPOINT}/${DEVICE_TOKEN}
   ```



## Send a Test Message by Using Marketing Cloud Engagement

After you send a test message by using the API, you can also send a test by using the Marketing Cloud Engagement user interface.

Make sure that you select the same environment MobilePush Administration page as you used to send the test message via the API. If you select **Development** on the MobilePush Administration page, Marketing Cloud Engagement contacts the `Sandbox` APNs server. If you select **Production**, it contacts the `Production` APNs server.
