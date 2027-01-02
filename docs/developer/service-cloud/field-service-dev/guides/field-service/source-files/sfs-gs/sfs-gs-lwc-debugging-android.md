---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d157b0607c5d71e7a2798e82bba4c9b99806eb2a0126381c2c002ccbfdaa93e4
title: Debug in Android
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/sfs-gs/sfs-gs-lwc-debugging-android.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/sfs-gs-lwc-debugging-android.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 21505c7bfa8c7430d3ef4ed78d5f5df2476ae18ebf488f436b3e4075c35734b8
products:
  - Field Service
---

# Debug in Android

Connect Chrome DevTools on your desktop to the WebView in the Field Service mobile app where your LWC is running.

1.  On your emulated Android device, open the Settings app.

2.  Enter `About emulated device` into the search bar and click it.

3.  Scroll to the bottom of the page and click **Build number** seven times.

    The message “You are now a developer!” appears when you click it enough, indicating that developer mode is enabled for the emulator.

4.  Launch Chrome on your desktop.

5.  In the location bar, enter `chrome://inspect/#devices`.

6.  Click **Inspect** for the WebView under the Remote Target emulator you’re using.


A window appears containing your emulator with Chrome DevTools connected to it. You can use Chrome DevTools to inspect the LWC element, set breakpoints, and see the console output. As with iOS, you can use the standard web development techniques for working with HTML, JavaScript, and CSS to run, test, debug, and improve your LWC.

![Chrome DevTools connected to the Field Service mobile app on Android, running our sample LWC](https://developer.salesforce.com/media/field-service-dev/qs_debugging_devtools.png)

See [Remote debugging WebViews](https://developer.chrome.com/docs/devtools/remote-debugging/webviews/) for additional basics, and [Debugging embedded JavaScript in an Android app using Chrome DevTools](https://engineering.salesforce.com/debugging-embedded-javascript-in-an-android-app-using-chrome-devtools-8553864ee09c) for a deep dive on debugging JavaScript in an embedded WebView of an Android mobile app.

