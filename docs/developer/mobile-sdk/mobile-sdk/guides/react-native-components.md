---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b65e845658a89a046e238e448478085d83e6f5ce8289c20bb163d59c68ef0fd2
title: Using Mobile SDK Components in React Native Apps
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/react-native-components.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/react-native-components.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f7efdbb8ab741e67cf86ecdffefb2a73ce889f1628230fef6bbd83b82280424
products:
  - Mobile App
---
# Using Mobile SDK Components in React Native Apps

React Native apps access the same Mobile SDK libraries as Mobile SDK native apps. For React Native, Mobile SDK provides JavaScript components, or bridges, that execute your JavaScript code as native Mobile SDK instructions.

In React Native, you access Mobile SDK functionality through the following native bridges:

- `react.force.oauth.ts`
- `react.force.net.ts`
- `react.force.smartstore.ts`
- `react.force.mobilesync.ts`

To use these bridges, add an import statement in your JavaScript code. The following example imports all four bridges.


```javascript
import { oauth, net, smartstore, mobilesync } from 'react-native-force';
```

React native apps built with forcereact pin `react-native-force` to the Mobile SDK 14.0.0 tag in the `package.json` file:

```nolang
"react-native-force": "git+https://github.com/forcedotcom/SalesforceMobileSDK-ReactNative.git#v14.0.0"
```

The `react-native-force` package ships with TypeScript type definitions, so TypeScript apps get full type checking and IDE autocompletion for all bridge APIs with no additional `@types` package required.

Under the hood, the bridges use the React Native New Architecture (TurboModules), which reduces the overhead of JavaScript-to-native calls. App-level code is unchanged; you still import and call the same bridge methods regardless of architecture.

**note:** You can’t use the `force.js` library with React Native.
