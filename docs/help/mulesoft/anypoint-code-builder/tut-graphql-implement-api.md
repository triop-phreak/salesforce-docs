---
product: Anypoint Code Builder
---

# Implement a GraphQL API

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Publish a GraphQL API schema to Anypoint Exchange. Then use Anypoint Code Builder to import and
scaffold the schema into a Mule application. Run and implement the interface.

## Before You Begin

Complete these procedures:

- Set up your MuleSoft environment. See [Getting Started with Anypoint Code Builder](start-acb) for
  more information.

- Download the [**Books API** GraphQL schema](_attachments/books-api.graphql).

  Alternatively, create a file named `books-api.graphql` with the following content:

  ```graphql
  schema {
    query: Query
  }

  type Query {
    bookById(id: ID): Book
    books: [Book]
    bestsellers: Bestsellers
  }

  type Book {
    id: ID!
    name: String
    pageCount: Int
    author: Author
  }

  type Author {
    id: ID!
    firstName: String
    lastName: String
  }

  type Bestsellers {
    books: [Book]
    authors: [Author]
  }
  ```

## Publish the GraphQL API to Exchange

To implement a GraphQL API, the API must first be manually published to Exchange:

1.  Navigate to Anypoint Exchange, and sign in.

    Show me how

    - US cloud (non-EU host): [Exchange (US)](https://anypoint.mulesoft.com/exchange/)

    - EU cloud (EU host): [Exchange (EU)](https://eu1.anypoint.mulesoft.com/exchange/)

2.  Click **Publish new asset**.

3.  For **Name**, type `books-api`.

4.  For **Asset types**, select **GraphQL API**.

5.  For **Method**, select **Upload a GraphQL API Schema**:

    ![A form for publishing a GraphQL API asset](_images/upload-graphql-api-exchange-method-select.png)

6.  For **File upload**, click **Choose file** and browse for your `books-api.graphql` schema file.

7.  For **Lifecycle state**, select **Stable**.

8.  Click **Publish**.

## Implement the GraphQL API Schema

Use Anypoint Code Builder to retrieve the schema from Anypoint Exchange and scaffold the schema into
an interface that you can implement.

1.  Open Anypoint Code Builder.

2.  Open the Command Palette.

    Show me how

    - Use the keyboard shortcuts:

      - Mac: Cmd+Shift+p

      - Windows: Ctrl+Shift+p

    - Select **View** > **Command Palette**.

3.  Provide the following command:

    ```command
    MuleSoft: Implement an API Specification
    ```

4.  If prompted to sign in to Anypoint Platform, click **Allow**, and follow the prompts to sign in.

5.  Configure your project using the following values:

    ![A form for implementing a new API specification](_images/implement-api-configure-in-task.png)

    1.  **Project Name**: `books-implementation`

    2.  **Project Location**: click **Browse**, and then select your home directory.

    3.  Search for your **books-api** specification in Exchange by typing `books` and pressing
        Return to display the results.

    4.  In the search results, hover over **books-api**, and click the **Add Asset** button that
        appears:

        ![A table of available API specifications with the Add Asset button highlighted](_images/select-books-graphql-api.png)

    5.  Provide **Mule runtime** and **Java** versions.

6.  Click **Create Project**.

7.  If prompted, trust the authors of the API specification.

    Trusting is required before you can work on the project.

    After you trust the authors, Anypoint Code Builder scaffolds your GraphQL API and creates a
    project with an empty flow for each type in your Books API GraphQL schema.

    <table><colgroup><col> <col></colgroup><thead><tr><th>GraphQL Schema</th><th>Mule Flow</th></tr></thead><tbody><tr><td><div><div><div><pre><code data-lang="GraphQL">type Query {
      bookById(id: ID): Book
      books: [Book]
      bestsellers: Bestsellers
    }

    type Book { id: ID! name: String pageCount: Int author: Author }

    type Author { id: ID! firstName: String lastName: String }

    type Bestsellers { books: [Book] authors: [Author]
    }</code></pre></div></div></div></td><td><div><div><div><pre><code data-lang="XML">&lt;flow
    name="Query.bookById"/&gt; &lt;flow name="Query.books"/&gt; &lt;flow
    name="Query.bestsellers"/&gt; &lt;flow name="Book.author"/&gt; &lt;flow
    name="Bestsellers.books"/&gt; &lt;flow
    name="Bestsellers.authors"/&gt;</code></pre></div></div></div></td></tr></tbody></table>

    Each flow contains configurations for the elements `<graphql-router:data-fetcher/>`,
    `<set-payload/>`, and \` <graphql-router:serialize/>\`. The `<graphql-router:data-fetcher>`
    element serves as a trigger for a flow. See
    [Mapping a GraphQL API to Your Data Sources](../apikit/latest/apikit-graphql-api-mapping) for
    more information about data fetchers.

8.  Proceed to [Test Your GraphQL Project](tut-graphql-test-first-implementation) to run your
    application in Anypoint Code Builder and post GraphQL queries to your endpoint.

[Test Your GraphQL Project](tut-graphql-test-first-implementation)
