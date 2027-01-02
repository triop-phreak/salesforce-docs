---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d9c33e86d689ee43ec479b5b64984bd7f36b2ab88923f63c6299d11000c7ea36
title: 生成 AI の例
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-code-builder/gen-ai-examples.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-code-builder/gen-ai-examples
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a7ebb646b38bebdb052c8905dd8570857bb9c7a514c63de7c3d1860dcf0160f5
description: MuleSoft Documentation Site
products:
  - Anypoint Code Builder
latest: true
---
# 生成 AI の例

これらのサンプルは、生成 AI 機能の使用を開始し、独自のユースケースに合わせてメッセージを作成する方法を理解するのに役立ちます。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">生成サポートは現在、RAML 1.0 および OAS 3.0 仕様に制限されています。</td></tr></tbody></table>

## [](#注文管理)注文管理

あなたの会社は成長を続ける E コマースプラットフォームを管理しており、顧客の注文の処理を効率化する方法を必要としています。バックエンドシステムで注文を作成、取得、更新、削除し、すべての操作で一貫したデータモデルと堅牢なエラー処理を確保できる API 仕様を構築したいと考えています。

このタスクの仕様を生成するには、次のようなメッセージを入力します。​`Generate an API specification for an order management system for an e-commerce platform. The API should include endpoints to create, retrieve, update, and delete orders, along with detailed definitions for request and response payloads, versioning details, and error handling mechanisms.`​ (E コマースプラットフォームの注文管理システムの API 仕様を生成します。API には、注文を作成、取得、更新、削除するためのエンドポイントに加えて、要求と応答のペイロード、バージョン設定の詳細、エラー処理メカニズムの詳細な定義が含まれている必要があります。)

このメッセージは、フォーカスされていたファイルと同じ仕様言語を使用して API 仕様を生成します。

```xml
openapi: 3.0.0
info:
  title: Order Management API
  version: 1.0.0
  description: API for managing orders in an e-commerce platform.
servers:
  - url: https://api.ecommerce.com/v1
paths:
  /orders:
    post: (1)
      summary: Create a new order
      operationId: createOrder
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/Order'
      responses:
        '201':
          description: Order created successfully
        '400':
          description: Bad request
        '401':
          description: Unauthorized
        '500':
          description: Internal server error
      security:
        - bearerAuth: []
    get: (2)
      summary: Retrieve all orders
      operationId: getOrders
      responses:
        '200':
          description: A list of orders
          content:
            application/json:
              schema:
                type: array
                items:
                  $ref: '#/components/schemas/Order'
        '401':
          description: Unauthorized
        '500':
          description: Internal server error
      security:
        - bearerAuth: []
  /orders/{orderId}: (3)
    get:
      summary: Retrieve a specific order
      operationId: getOrder
      parameters:
        - name: orderId
          in: path
          required: true
          schema:
            type: string
      responses:
        '200':
          description: Order details
        '404':
          description: Order not found
    put:
      summary: Update an existing order
      operationId: updateOrder
      parameters:
        - name: orderId
          in: path
          required: true
          schema:
            type: string
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/Order'
      responses:
        '200':
          description: Order updated successfully
        '404':
          description: Order not found
    delete:
      summary: Delete an order
      operationId: deleteOrder
      parameters:
        - name: orderId
          in: path
          required: true
          schema:
            type: string
      responses:
        '204':
          description: Order deleted successfully
        '404':
          description: Order not found
components:
  securitySchemes: (4)
    bearerAuth:
      type: http
      scheme: bearer
      bearerFormat: JWT
  schemas: (5)
    Order:
      type: object
      properties:
        id:
          type: string
        customerId:
          type: string
        items:
          type: array
          items:
            $ref: '#/components/schemas/OrderItem'
        totalAmount:
          type: number
          format: float
        status:
          type: string
          enum: [pending, processing, completed, cancelled]
    OrderItem:
      type: object
      properties:
        productId:
          type: string
        quantity:
          type: integer
        price:
          type: number
          format: float
```

<table><tbody><tr><td><i class="conum" data-value="1"></i><b>1</b></td><td><strong>新しい注文を作成する</strong>​: <code>POST /orders</code>​ 操作は JSON ペイロードを受け入れ、成功またはエラーの応答を返します。</td></tr><tr><td><i class="conum" data-value="2"></i><b>2</b></td><td><strong>すべての注文のリストを取得する</strong>​: <code>GET /orders</code>​ 操作は、注文オブジェクトの配列を返します。</td></tr><tr><td><i class="conum" data-value="3"></i><b>3</b></td><td><strong>特定の注文の操作を処理する</strong>​: パスパラメーター検証を使用する ​<code>/orders/{orderId}</code>​ の ​<code>GET</code>​、​<code>PUT</code>​、​<code>DELETE</code>​ メソッドが含まれます。</td></tr><tr><td><i class="conum" data-value="4"></i><b>4</b></td><td><strong>ベアラートークン認証を使用する</strong>​: すべてのエンドポイントを保護するために、​<code>bearerAuth</code>​ スキームが適用されます。</td></tr><tr><td><i class="conum" data-value="5"></i><b>5</b></td><td><strong>再利用可能なデータモデルを定義する</strong>​: <code>Order</code>​ および ​<code>OrderItem</code>​ スキーマは、要求ペイロードと応答ペイロードに一貫した構造を提供します。</td></tr></tbody></table>

## [](#在庫管理)在庫管理

あなたのビジネスは、複数のウェアハウスやストアフロントにわたる商品在庫を追跡および管理する必要があります。正確な在庫レベルを確保し、過剰販売を防ぐために、商品の作成、更新、削除、リストをサポートする API 仕様を生成する必要があります。仕様には、明確なデータモデル、入力規則ルール、適切なセキュリティメカニズムが含まれている必要があります。

このタスクの仕様を生成するには、次のようなメッセージを入力します。 ​`Generate an API specification for an inventory management system. The API should expose endpoints to manage products and stock levels, support operations to add, update, delete, and list products, and include clear definitions for data models, input validation rules, and security considerations.`​ (在庫管理システムの API 仕様を生成します。API は、商品と在庫レベルを管理し、商品の追加、更新、削除、リストの操作をサポートするためのエンドポイントを公開し、データモデル、入力検証ルール、セキュリティ上の考慮事項の明確な定義を含める必要があります。)

```xml
openapi: 3.0.0
info:
  title: Inventory Management API
  version: 1.0.0
  description: API for managing products and stock levels.
servers:
  - url: https://api.inventory.com/v1
paths:
  /products:
    post: (1)
      summary: Add a new product
      operationId: addProduct
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/Product'
      responses:
        '201':
          description: Product added successfully
        '400':
          description: Invalid input
      security:
        - bearerAuth: []
    get: (2)
      summary: List all products
      operationId: listProducts
      responses:
        '200':
          description: A list of products
          content:
            application/json:
              schema:
                type: array
                items:
                  $ref: '#/components/schemas/Product'
        '500':
          description: Internal server error
      security:
        - bearerAuth: []
  /products/{productId}: (3)
    get:
      summary: Get product details
      operationId: getProduct
      parameters:
        - name: productId
          in: path
          required: true
          schema:
            type: string
      responses:
        '200':
          description: Product data
        '404':
          description: Product not found
    put:
      summary: Update a product
      operationId: updateProduct
      parameters:
        - name: productId
          in: path
          required: true
          schema:
            type: string
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/Product'
      responses:
        '200':
          description: Product updated
        '400':
          description: Invalid input
        '404':
          description: Product not found
    delete:
      summary: Delete a product
      operationId: deleteProduct
      parameters:
        - name: productId
          in: path
          required: true
          schema:
            type: string
      responses:
        '204':
          description: Product deleted
        '404':
          description: Product not found
components:
  securitySchemes:(4)
    bearerAuth:
      type: http
      scheme: bearer
      bearerFormat: JWT
  schemas: (5)
    Product:
      type: object
      required: [id, name, quantity, price]
      properties:
        id:
          type: string
        name:
          type: string
        description:
          type: string
        quantity:
          type: integer
          minimum: 0
        price:
          type: number
          format: float
```

<table><tbody><tr><td><i class="conum" data-value="1"></i><b>1</b></td><td><strong>新しい商品を作成する</strong>​: <code>POST /products</code>​ 操作は、JSON ペイロードを使用して商品を定義します。</td></tr><tr><td><i class="conum" data-value="2"></i><b>2</b></td><td><strong>すべての商品をリストする</strong>​: <code>GET /products</code>​ 操作は、在庫商品の配列を返します。</td></tr><tr><td><i class="conum" data-value="3"></i><b>3</b></td><td><strong>個々の商品を管理する</strong>​: ID を使用して特定の商品を取得、更新、または削除する操作が含まれます。</td></tr><tr><td><i class="conum" data-value="4"></i><b>4</b></td><td><strong>ベアラー認証でエンドポイントを保護する</strong>​: この API は ​<code>bearerAuth</code>​ を使用して、インベントリ操作を保護します。</td></tr><tr><td><i class="conum" data-value="5"></i><b>5</b></td><td><strong>検証済みの商品スキーマを含める</strong>​: この商品スキーマは、必須項目と検証 (数量の最小値: 0 など) を適用します。</td></tr></tbody></table>

## [](#ユーザーの認証と管理)ユーザーの認証と管理

あなたのアプリケーションは、ユーザーデータを保護し、サービスへのアクセスを管理するために、安全で信頼性の高いユーザー認証が必要です。これをサポートするため、ユーザー登録、ログイン、トークン管理、パスワードのリセットを処理する API 仕様を生成する必要があります。仕様には、適切な入力規則、エラー応答、セキュリティのベストプラクティスが含まれている必要があります。

このタスクの仕様を生成するには、次のようなメッセージを入力します。

`Generate an API specification for a user authentication and management service. The API should support endpoints for user registration, login, token management, and password resets, including thorough details on input validation, error responses, and necessary security protocols.`​ (ユーザー認証および管理サービスの API 仕様を生成します。API は、入力規則、エラー応答、必要なセキュリティプロトコルに関する詳細な情報を含め、ユーザー登録、ログイン、トークン管理、パスワードリセットのエンドポイントをサポートする必要があります。)

このメッセージは、フォーカスされていたファイルと同じ仕様言語を使用して API 仕様を生成します。

```xml
openapi: 3.0.0
info:
  title: User Auth API
  version: 1.0.0
  description: API for managing user authentication and credentials.
servers:
  - url: https://api.example.com/v1
paths:
  /register:  (1)
    post:
      summary: Register a new user
      operationId: registerUser
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/RegisterRequest'
      responses:
        '201':
          description: User created
        '400':
          description: Invalid input
  /login:  (2)
    post:
      summary: Authenticate a user
      operationId: loginUser
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/LoginRequest'
      responses:
        '200':
          description: Login successful
        '401':
          description: Unauthorized
  /token/refresh: (3)
    post:
      summary: Refresh an access token
      operationId: refreshToken
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/RefreshRequest'
      responses:
        '200':
          description: Token refreshed
        '401':
          description: Invalid refresh token
  /reset-password:    (4)
    post:
      summary: Request password reset
      operationId: resetPassword
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/ResetRequest'
      responses:
        '200':
          description: Password reset email sent
        '404':
          description: User not found
components:
  securitySchemes:    (5)
    bearerAuth:
      type: http
      scheme: bearer
      bearerFormat: JWT
  schemas:      (6)
    RegisterRequest:
      type: object
      required: [email, password]
      properties:
        email:
          type: string
          format: email
        password:
          type: string
          minLength: 8
    LoginRequest:
      type: object
      required: [email, password]
      properties:
        email:
          type: string
        password:
          type: string
    RefreshRequest:
      type: object
      required: [refreshToken]
      properties:
        refreshToken:
          type: string
    ResetRequest:
      type: object
      required: [email]
      properties:
        email:
          type: string
```

<table><tbody><tr><td><i class="conum" data-value="1"></i><b>1</b></td><td><strong>新規ユーザーを登録する</strong>​: <code>POST /register</code>​ は入力を検証し、新しいユーザーアカウントを作成します。</td></tr><tr><td><i class="conum" data-value="2"></i><b>2</b></td><td><strong>ユーザーをログインする</strong>​: <code>POST /login</code>​ はログイン情報を確認し、成功時にトークンを返します。</td></tr><tr><td><i class="conum" data-value="3"></i><b>3</b></td><td><strong>トークンを更新する</strong>​: <code>POST /token/refresh</code>​ は、更新トークンを使用して新しいアクセストークンを発行します。</td></tr><tr><td><i class="conum" data-value="4"></i><b>4</b></td><td><strong>パスワードのリセットを開始する</strong>​: ユーザーが存在する場合、​<code>POST /reset-password</code>​ はリセットメールを送信します。</td></tr><tr><td><i class="conum" data-value="5"></i><b>5</b></td><td><strong>エンドポイントを保護する</strong>​: 保護されたすべてのルートは JWT ベアラー認証を使用します。</td></tr><tr><td><i class="conum" data-value="6"></i><b>6</b></td><td><strong>スキーマを定義する</strong>​: <code>UserRegistration</code>​ および ​<code>UserLogin</code>​ スキーマには、​<code>minLength</code>​ や ​<code>format: email</code>​ などの入力規則が含まれます。</td></tr></tbody></table>