---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e1a8d0266160ac21f81bff17e2257bc3802719e78319bec0999fa69f94d00633
title: Configuring Advanced Authentication in iOS Apps
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/auth-ios-advanced.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/auth-ios-advanced.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 24dc9638a6e31cb55819d993e5433dd028b5a272b458cc69127f3d3216f0c1b4
products:
  - Mobile App
---
# Configuring Advanced Authentication in iOS Apps

To support advanced auth, all iOS apps require some custom configuration.

Advanced auth in iOS uses the latest iOS technology supported by the current Mobile SDK release.

## Standard Authentication Versus Advanced Authentication

Here’s a partial list of differences between standard and advanced auth on iOS. These differences are specific to My Domain browser-based authentication.

- Standard auth flow: This flow uses `WKWebView`. This class offers a superior user experience with access to the iOS view toolbar and other compelling features.
- Advanced auth flow: Advanced auth uses the latest iOS technology supported by the current Mobile SDK release. It’s the more secure option—it doesn’t allow the app to set cookies or inject content into the view without the customer's consent. In advanced mode, the auth flow doesn’t swizzle.

## App Configuration

In iOS apps, the steps are the same for both MDM certificate-based and browser-based approaches. Perform the following steps to guarantee compatibility with all orgs.

- Add your custom URL schemes for the OAuth redirect URI to your project’s `Info.plist` file.

  1.  In your app’s `Info.plist` file, create a key named `CFBundleURLTypes`.
  2.  Assign the key an array that contains a dictionary with the following keys:

      <sfdocstbl><table><col /><col /><col /><thead><tr><th>Name</th><th>Type</th><th>Value</th></tr></thead><tbody><tr><td><code>CFBundleURLName</code></td><td>String</td><td>A unique abstract name of the URL scheme, preferably an identifier in reverse-DNS style. For example: <code>com.acme.myscheme</code>.</td></tr><tr><td><code>CFBundleURLSchemes</code></td><td>Array of strings</td><td>URL scheme names, such as <code>http</code> and <code>mailto</code>.</td></tr></tbody></table></sfdocstbl>

**note:** If your org enforces passkeys for MFA, enable "Use the native browser for user authentication on iOS" in My Domain before users register passkeys. Without this setting, users can become locked out and will have to reinstall the app or clear app data to recover. Salesforce is [enforcing phishing-resistant multi-factor authentication](https://help.salesforce.com/s/articleView?id=005321563&type=1) (MFA) for all users with the System Administrator profile, Modify All Data, View All Data, Customize Application, or Author Apex permissions. Enable native browser authentication for iOS in My Domain on Mobile SDK apps before the requirement begins.

## Example

If your OAuth callback URI is `com.mydomain.myapp://oauth/success`, add the following key to your `Info.plist` file:



```xml
<key>CFBundleURLTypes</key>
<array>
    <dict>
        <key>CFBundleURLName</key>
        <string>com.mydomain.myapp</string>
        <key>CFBundleURLSchemes</key>
        <array>
            <string>com.mydomain.myapp</string>
        </array>
    </dict>
</array>
```

In this example, the URL scheme and URL name are the same, but this matching is not required. You can add as many schemes as your app requires.

## See Also

- For information on server-side My Domain configuration, see [Customize Your My Domain Login Page with Your Brand](https://help.salesforce.com/articleView?id=domain_name_login_branding.htm) in _Salesforce Help_.
- For MDM configuration details, see [“Mobile Device Management (MDM)”](https://help.salesforce.com/s/articleView?id=sf.mobile_security_mdm.htm) in _Salesforce Mobile App Security Guide_.
- For information on configuring iOS URL schemes, look up at [“Inter-App Communication” or “Custom URL Schemes” in the _App Programming Guide for iOS_ at developer.apple.com/documentation/.](https://developer.apple.com/documentation/).
