---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 08cd50612406efc6bcd9044c322e7592b4ffb876dcef21b6858b2efea69cde08
title: Using TypeScript in React Native Projects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/react-native-typescript.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/react-native-typescript.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57cff7aa76f595976907742db96d0e722606a55fa94090674aa243cdb5af716d
products:
  - Mobile App
---
# Using TypeScript in React Native Projects

TypeScript is the default language for Mobile SDK React Native projects. It helps you write safer, more maintainable code while remaining fully compatible with JavaScript files in the same project.

The default template for React Native apps is `ReactNativeTypeScriptTemplate`. You can view or download it at [the ReactNativeTypeScriptTemplate directory](https://github.com/forcedotcom/SalesforceMobileSDK-Templates/tree/v14.0.0/ReactNativeTypeScriptTemplate) of the SalesforceMobileSDK-Templates GitHub repo.

Source code for TypeScript apps can reside in `*.ts`, `*.tsx`, or `*.js` files. For example, the default template uses `app.tsx` as its root component. Adding types is straightforward:

- Imports are the same as in JavaScript.
- Type annotations are minimal — add them where they add value, omit them where TypeScript can infer them.

In `app.tsx`, the template defines custom interfaces for the Salesforce response and component props:

```typescript
interface ContactRecord {
  Id: string;
  Name: string;
}

interface QueryResponse {
  records: ContactRecord[];
}

interface Props {
  navigation: any;
}
```

These types are applied to a functional component that uses React hooks. For example, `useState` initializes the contact list and `useEffect` fetches records after the component mounts:

```typescript
const ContactListScreen: React.FC<Props> = ({ navigation }) => {
  const [data, setData] = useState<ContactRecord[]>([]);

  useEffect(() => {
    smartstore
      .runSmartQuery(contactsQuery)
      .then((response: QueryResponse) => setData(response.records))
      .catch((error) => console.log("Failed to query: " + error));
  }, []);

  // ...render contacts
};
```

The `QueryResponse` type secures the value returned from the SOQL query. If Salesforce returns data that conflicts with the `QueryResponse` definition, you get a compile-time error. However, the interface doesn’t disallow extra fields—it only validates the fields it declares. Thus, accessing `response.records` succeeds even if the server returns additional properties.
