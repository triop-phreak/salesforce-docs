---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: da86d742e7907c165b8a3716000bb60beed4f1ecbbba21fed9e2f12764c50048
title: Amazon Redshift IAM OAuth 설정
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/config_oauth_redshift_iam.md
canonical_url: https://help.tableau.com/current/online/ko-kr/config_oauth_redshift_iam.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ebe2805c72ca2ac453fb5c6ec1289108db63f5deb20eefa581fd512da366e87d
description: Set up Amazon Redshift IAM OAuth identity federation from an external IdP for Tableau.
products:
  - Tableau Cloud
  - Tableau Desktop
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Amazon Redshift IAM OAuth 설정

이들 지침은 이전 AWS IAM 서비스에 적용됩니다.IAM IDC 통합에 대해서는 [Amazon Redshift IAM 아이덴티티 센터 OAuth 설정](https://help.tableau.com/current/online/ko-kr/config_oauth_redshift_iam_idc.htm)을 참조하십시오.

ID 공급자에 따라 통합을 구성하는 데 여러 단계가 필요할 수 있습니다.다음은 개요 수준의 정보입니다.Tableau는 AWS 또는 IDP를 구성하는 방법에 대한 자세한 지침을 제공할 수 없지만 일반적인 접근 방식은 아래에 설명되어 있습니다.

**참고**: Tableau Bridge를 통해 Tableau Cloud에 연결하는 OAuth 연결의 경우 일회용 새로 고침 토큰(경우에 따라, 순환식 새로 고침 토큰 또는 새로 고침 토큰 순환이라고도 함)이 지원되지 않습니다. 이러한 토큰에 대한 지원은 향후 릴리스에서 제공될 예정입니다.

## 1단계: IDP 구성

1. Tableau Desktop용 IDP 및 Tableau Server 또는 Tableau Cloud에서 OAuth 클라이언트를 만듭니다.Desktop 클라이언트에는 `PKCE` 활성화가 필요하고 `http://localhost` 리디렉션을 사용해야 합니다.
2. 권한 부여에 사용할 사용자 지정 클레임을 역할에 추가합니다.특히 원본 IAM을 사용하는 경우 `DbUser` 및 `DbGroups`에 대한 클레임을 추가하려 할 수 있습니다.이들은 나중에 IAM 정책에서 사용될 수 있습니다.
3. Tableau OAuth 구성 파일을 만듭니다.[GitHub](https://tableau.github.io/connector-plugin-sdk/docs/oauth "GitHub의 OAuth 설명서")의 설명서와 [여기](https://github.com/tableau/connector-plugin-sdk/tree/master/samples/components/oauth "GitHub의 OAuth 예시")에서 예시를 참조하십시오.다른 IDP의 사례도 유용합니다.
    
    1. Tableau OAuth 구성 ID 앞에 '`custom_`'을 붙여야 합니다.
        
        **참고:** Oauth 구성 ID는 최대 36자로 제한합니다.이보다 긴 ID를 사용하면 오류가 발생하지는 않지만 작동하지도 않습니다.
    2. IDP가 동적 localhost 포트를 지원하는 경우 `OAUTH_CAP_FIXED_PORT_IN_CALLBACK_URL`을 사용하지 않도록 설정합니다.IDP가 지원하지 않는 경우 구성 파일과 IDP의 허용 목록에 여러 localhost 콜백 URL을 추가해야 합니다.
4. 데스크톱 호스트의 각 응용 프로그램과 연결된 `OAuthConfigs` 폴더(Tableau Desktop, Tableau Prep Builder, Tableau Bridge)와 OAuth를 사용할 각 Tableau Server 및 Tableau Cloud 사이트에 새 Tableau OAuth 구성 파일을 설치합니다.

## AWS에서 IDP 구성

1.AWS에서 IDP 모델을 만듭니다.Amazon 설명서 [웹 아이덴티티 페더레이션](https://docs.aws.amazon.com/ko_kr/IAM/latest/UserGuide/id_roles_providers_oidc.html "웹 아이덴티티 페더레이션에 대한 AWS 설명서") 및 [OIDC ID 공급자 생성](https://docs.aws.amazon.com/ko_kr/IAM/latest/UserGuide/id_roles_providers_create_oidc.html "OIDC ID 공급자 생성에 대한 AWS 설명서")을 참조하십시오.

2.특히 IDP를 위해 역할과 정책을 만듭니다.AWS 설명서에서 [OIDC를 위한 역할 생성](https://docs.aws.amazon.com/ko_kr/IAM/latest/UserGuide/id_roles_create_for-idp_oidc.html "OIDC용 역할 생성에 대한 AWS 설명서")을 참조하십시오.

## Redshift 사용자의 역할 구성

Redshift에 필요한 정책을 연결할 수 있습니다.토큰의 사용자 지정 클레임을 사용하여 역할에 권한을 부여할 수도 있습니다.[AWS 설명서](https://docs.aws.amazon.com/redshift/latest/mgmt/options-for-providing-iam-credentials.html "IAM 자격 증명 제공에 대한 AWS 설명서")에 SAML을 사용한 몇 가지 예가 있습니다.이들 예는 OAuth에 쉽게 적용할 수 있습니다.OAuth의 경우 클레임은 단순히 '`DbUser`', '`DbGroups`' 등입니다.

다음은 AWS 설명서에 있는 정책의 예입니다.

{  
"Version": "2012-10-17",  
"Statement": \[  
{  
"Effect": "Allow",  
"Action": "redshift:GetClusterCredentials",  
"Resource": \[  
"arn:aws:redshift:us-west-1:123456789012:dbname:cluster-identifier/dev",  
"arn:aws:redshift:us-west-1:123456789012:dbuser:cluster-identifier/${redshift:DbUser}",  
"arn:aws:redshift:us-west-1:123456789012:cluster:cluster-identifier"  
\],  
"Condition": {  
"StringEquals": {  
"aws:userid": "AROAJ2UCCR6DPCEXAMPLE:${redshift:DbUser}@example.com"  
}  
}  
},  
{  
"Effect": "Allow"  
"Action": "redshift:CreateClusterUser",  
"Resource": "arn:aws:redshift:us-west-1:12345:dbuser:cluster-identifier/${redshift:DbUser}"  
},  
{  
"Effect": "Allow",  
"Action": "redshift:JoinGroup",  
"Resource": "arn:aws:redshift:us-west-1:12345:dbgroup:cluster-identifier/my\_dbgroup"  
},  
{  
"Effect": "Allow",  
"Action": \[  
"redshift:DescribeClusters",  
"iam:ListRoles"  
\],  
"Resource": "\*"  
}  
\]  
}

## Redshift에 연결

사용자는 맡을 역할 ARN을 지정한 다음 이전에 설치된 OAuth 구성을 선택해야 합니다.

![](/tableau/current/ko-kr/online/ko-kr/Img/redshift_oauth__iam_connect.png)

올바로 구성되면 사용자는 Tableau에 대해 토큰을 인증하고 권한을 부여할 수 있도록 IDP로 리디렉션됩니다.Tableau에 openid 및 새로 고침 토큰이 수신됩니다.AWS는 IDP에서 토큰과 서명을 검증하고, 토큰에서 클레임을 추출하고, 클레임과 IAM 역할의 매핑을 조회하고, Tableau가 사용자를 대신하여 역할을 맡는 것을 허용하거나 차단할 수 있습니다.이를 [AssumeRoleWithWebIdentity](https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRoleWithWebIdentity.html "AssumeRoleWithWebIdentity에 대한 AWS 설명서")라고 합니다.

## 토큰

기본적으로 Redshift OAuth IAM은 ID 토큰을 드라이버에 전달합니다.Tableau Bridge를 사용하는 고객을 포함하여 온프레미스 고객의 경우 대신 TDC 파일을 사용하여 액세스 토큰을 전달할 수 있습니다.

<connection-customization class='redshift' enabled='true' version='10.0'>
	<vendor name='redshift' />
	<driver name='redshift' />
	<customizations>
		<customization name='CAP\_OAUTH\_FEDERATE\_ACCESS\_TOKEN' value='yes'/>
	</customizations>
</connection-customization>
		

.tdc 파일 구성 및 설치에 대한 자세한 내용은 [연결 사용자 지정 및 조정](https://help.tableau.com/current/pro/desktop/ko-kr/connect_customize.htm) 및 [Tableau Server에서 .tdc 파일 사용](https://help.salesforce.com/s/articleView?id=001458291&type=1)을 참조하십시오.

## 그룹 페더레이션 정보

IAM 역할과 함께 OAuth 인증을 사용하는 경우 그룹 페더레이션을 사용할지 여부를 선택할 수 있습니다.이렇게 하면 커넥터가 Redshift와 연동하기 위해 인증 API와 상호 작용하는 방식이 변경됩니다.

- 연결 중에 그룹 페더레이션 확인란(버전 2025.1 이상에서 사용 가능)을 선택하면 Redshift 드라이버는 프로비저닝된 클러스터에서 자격 증명을 얻기 위해 [`getClusterCredentialsWithIAM`](https://docs.aws.amazon.com/redshift/latest/APIReference/API_GetClusterCredentialsWithIAM.html) API를 사용합니다.
- 그룹 페더레이션 확인란을 선택하지 않은 경우 [`getClusterCredentials`](https://docs.aws.amazon.com/redshift/latest/APIReference/API_GetClusterCredentials.html) API가 대신 사용됩니다.

이 두 API는 약간 다른 속성을 가진 IAM 토큰을 반환합니다.자세한 내용은 위 링크의 AWS API 설명서와 [ODBC 드라이버 옵션(영문)](https://docs.aws.amazon.com/redshift/latest/mgmt/odbc20-configuration-options.html "AWS에 ODBC 2.0을 구성하는 방법에 대한 정보")을 참조하십시오.

#### 사용 시 참고 사항

- Tableau Desktop 및 Tableau Prep Builder 2024.3 이전 버전의 경우 'group\_federation=1'을 사용하여 고급 드라이버 구성 필드에서 이를 설정할 수 있습니다.또한 사용자 지정 연결 속성을 정의하는 데 TDC 파일을 사용하여 구성할 수도 있습니다.TDC 사용에 대한 자세한 내용은 [연결 사용자 지정 및 조정](https://help.tableau.com/current/pro/desktop/ko-kr/connect_customize.htm)을 참조하십시오.
- 2024.3 버전부터 온프레미스(Tableau Desktop, Tableau Prep Builder 및 Tableau Server)의 연결 대화 상자에 group\_federation 필드가 있습니다.이는 2025.1부터 Tableau Cloud에서 사용할 수 있습니다(2025년 2월부터 사용 가능).
- Tableau Server에서 그룹 페더레이션을 사용하려면 ODBC extras 허용 목록에 group\_federation을 추가해야 합니다.자세한 내용은 [지정 커넥터에 대한 연결 문자열 사용자 지정](https://help.tableau.com/current/pro/desktop/ko-kr/connect_string_custom.htm)을 참조하십시오.

## Okta

Okta를 사용하는 경우 '조직 권한 부여 서버'보다는 '사용자 지정 권한 부여 서버'를 사용하는 것이 더 좋습니다.사용자 지정 권한 부여 서버가 더 유연합니다.기본적으로 생성된 'default'라는 사용자 지정 권한 부여 서버가 있습니다.권한 부여 URL은 다음과 같이 표시됩니다.

https://${yourOktaDomain}/oauth2/{authServerName}/v1/authorize

![](/tableau/current/ko-kr/online/ko-kr/Img/redshift_oauth_iam_okta_800x332.png)

## 드라이버 업데이트

기존 IAM 서비스를 사용하는 Redshift OAuth의 경우 다음 중 하나를 사용할 수 있습니다.

- 버전 1.59 이상의 Redshift ODBC v1 드라이버([https://docs.aws.amazon.com/redshift/latest/mgmt/configure-odbc-connection.html](https://docs.aws.amazon.com/redshift/latest/mgmt/configure-odbc-connection.html "Amazon에서 Redshift ODBC V1 드라이버 다운로드")에서 다운로드 가능)
- 버전 2.0.1.0 이상의 Redshift ODBC v2 드라이버([https://github.com/aws/amazon-redshift-odbc-driver/tags](https://github.com/aws/amazon-redshift-odbc-driver/tags "Amazon에서 Redshift ODBC V2 드라이버 다운로드")에서 다운로드 가능).참고로, OSX용 v2 드라이버는 없습니다.

## 문제 해결

오류를 진단하는 가장 좋은 방법은 Tableau를 제거하는 것입니다.대신 드라이버 관리자 또는 유사한 도구를 사용하여 테스트할 수 있습니다.이 테스트는 문제 해결을 위한 것이므로 이 기능을 일상적으로 사용할 때는 DSN 또는 '기타 ODBC' 커넥터를 사용해서는 안 됩니다.유효한 테스트를 보장하기 위해, 클러스터 정보, 데이터베이스, 토큰 및 네임스페이스를 제외한 매개 변수는 아래와 같아야 합니다.

**참고:** 테스트 시 DSN의 연결 문자열에 DbUser 또는 DbGroups를 지정하지 마십시오. Tableau는 이러한 항목에 액세스할 수 없으며 이들을 연결 문자열에 포함할 수 없습니다.이들을 토큰 클레임에는 포함할 수 있습니다.

첫 번째 연결 시 드라이버에서 유효하지 않거나 만료된 토큰에 대한 오류 메시지가 표시되면(오류 메시지에 \[28000\] 또는 \[08001\]과 같은 SQLState 오류 코드가 표시됨) Tableau에서 OAuth 흐름이 성공적으로 완료되었고 드라이버에서 실패한 것입니다.이는 AWS 측이나 IDP 측의 구성이 잘못되었음을 의미합니다.또한 드라이버에서 반환되는 사용 권한 또는 권한 부여 오류가 있을 수도 있으며, 이는 또한 Tableau에서 제어할 수 없는 부분입니다.

테스트를 시작하기 전에, 먼저 드라이버에 보낼 액세스 토큰(IAM IDC의 기본값) 또는 새로 고침 토큰(사용자 지정한 경우)을 가져와야 합니다.

Okta를 예로 들면 다음과 같습니다.이를 수행하는 방법은 거의 모든 IDP에서 매우 유사합니다.이 방식을 사용하려면 리소스 소유자 비밀번호 부여 유형을 사용하도록 설정해야 합니다.IDP URL, 클라이언트 암호, 클라이언트 ID, 사용자 이름 및 비밀번호를 입력하십시오.

curl -X POST "https://OKTA\_URL/v1/token" \\  
\-H 'accept: application/json' \\  
\-H "Authorization: Basic $(echo -n 'CLIENTID:CLIENTSECRET' | base64)" \\  
\-H "Content-Type: application/x-www-form-urlencoded" \\  
\-d "grant\_type=password&username=USER&password=PASSWORD&scope=openid"

토큰이 있으면 DSN을 사용하여 테스트할 수 있습니다.Windows에서는 ODBC 드라이버 관리자를 사용할 수 있습니다.Mac에서는 iODBC 드라이버 관리자 UI를 사용할 수 있습니다.Linux에서는 Tableau Server의 customer-bin 폴더에 포함된 isql 명령줄 도구를 사용할 수 있습니다.

고정된 AWS 프로필을 사용하는 플러그인은 해당 연결의 모든 사용자에 대해 동일한 프로필을 사용해야 작동합니다.다른 OAuth 플러그인은 시스템 브라우저에 직접 액세스해야 하지만, 이는 서버 측에서 작동하지 않습니다.

다음은 Windows에서 ODBC 드라이버 관리자를 사용하는 예입니다.

![](/tableau/current/ko-kr/online/ko-kr/Img/redshift_oauth_iam_troubleshoot.jpg)