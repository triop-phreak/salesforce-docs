---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8159a015c49e5894eb3227dbba31093f4cf3e08f3a73dd9af13b66b2eabe81b5
title: "마이그레이션 계획: 사이트"
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/cmt-plan_servers.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/cmt-plan_servers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f2cbc6a39aacc3bd5d11c55bfd7b3f469072501c228d1c249975b96cc0dbdfc9
description: Sign in to source and destination sites to start a Content Migration Tool migration plan.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 마이그레이션 계획: 사이트

Tableau Content Migration Tool에서 마이그레이션 계획을 만들 때 첫 번째 단계는 원본 및 대상 사이트에 로그인하는 것입니다.

계획 수립 단계의 Sites 섹션에서 원본 및 대상 사이트에 로그인하게 됩니다. 사용하는 사용자 자격 증명의 사용 권한에 따라 마이그레이션 계획을 만들 때 표시되는 사이트와 프로젝트가 결정됩니다. 사용자가 액세스할 수 있는 콘텐츠만 마이그레이션할 수 있습니다.

![Tableau에서 원본 및 대상 연결을 선택하기 위한 이중 패널 인터페이스입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/cmt-plan-servers.png)

## 필요한 사용 권한 및 라이선스

원본 및 대상 사이트에 로그인하는 데 사용되는 사용자 계정에 Explorer 이상의 역할과 마이그레이션하려는 콘텐츠에 대한 다음 사용 권한이 있어야 합니다.

- 보기
- 통합 문서 다운로드/복사본 저장
- 선택 사항: 관리자(통합 문서 선택, 사용자 목록 액세스 등)

원본 및 대상 사이트 모두에 Advanced Management 기능이 있어야 합니다. 자세한 내용은 [Tableau Server의 Tableau Advanced Management 정보](https://help.tableau.com/current/server-linux/ko-kr/itm_intro.htm)를 참조하십시오.

## 1단계: 원본

이것이 마이그레이션의 시작 지점입니다. Tableau Server 에 로그인한 다음 원본으로 사용할 _사이트_를 선택합니다. 사이트는 선택한 사용자의 관련 콘텐츠를 그룹화하기 위해 Tableau 내에 만들어지는 통합 문서, 데이터 및 사용자 목록의 독립적인 사일로입니다. 한 번에 한 사이트의 콘텐츠만 마이그레이션할 수 있습니다.

### 원본 사이트에 로그인

아래 단계에 따라 Tableau Cloud 또는 Tableau Server에 로그인합니다. SSO(Single Sign-On) 방식과 Tableau 및 MFA 방식으로 Tableau Cloud에 로그인하는 방법에 대한 자세한 내용은 [Tableau Cloud에 로그인](https://help.tableau.com/current/online/ko-kr/to_signin.htm)을 참조하십시오.

1. Tableau에 로그인을 클릭합니다.
2. 연결 선택 대화 상자 창에서 저장된 연결을 선택하고 계속을 클릭합니다.
    
    ![Tableau Cloud용 연결 선택 인터페이스이며, 연결 편집 옵션이 있습니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/cmt-plan-select-server.png)
    
    사용할 수 있는 연결이 없는 경우 저장된 연결 추가 또는 편집을 클릭하여 새 연결을 추가합니다. 자세한 내용은 [저장된 연결](#saved-connections)을 참조하십시오.
3. 사용자 이름 및 비밀번호를 입력하고 로그인을 클릭합니다.
    
    서버에 SAML 또는 Single Sign-On을 구성한 경우 인증 프로세스를 완료하기 위해 ID 공급자 로그인 페이지로 리디렉션됩니다.
4. 사용할 사이트를 선택합니다.
    
    ![검색 필드와 사용 가능한 사이트 목록을 갖춘 사이트 선택 인터페이스입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/cmt-plan-servers-source-sites.png)

원본 서버를 변경하거나 사이트 선택을 업데이트하려면 다른 원본 선택을 클릭합니다.

## 2단계: 대상

대상 사이트(콘텐츠가 마이그레이션될 사이트)에 대해 로그인 프로세스를 반복합니다.

동일한 Tableau 사이트의 두 프로젝트 간에 통합 문서를 마이그레이션하는 경우 원본 및 대상 사이트의 로그인 자격 증명은 동일합니다(서버 URL 및 사이트 이름 포함).

## 저장된 연결

저장된 연결을 사용하면 다시 사용할 수 있는 연결을 만들어 원본 및 대상 사이트에 빠르게 로그인할 수 있습니다. 저장된 연결을 추가할 때는 사이트에 대해 선호하는 로그인 방법을 지정해야 합니다.

2021.2에서 Content Migration Tool은 다음과 같은 로그인 방법을 지원합니다.

- **개인용 액세스 토큰:** 사용자가 마이그레이션 계획의 보안, 감사 및 자동화를 개선하기 위해 오래 지속되는 인증 토큰을 만들 수 있습니다. 개인용 액세스 토큰을 사용하면 Content Migration Tool에 대화형 로그인 없이 로그인할 수 있습니다. 자세한 내용은 [개인용 액세스 토큰](https://help.tableau.com/current/server-linux/ko-kr/security_personal_access_tokens.htm)을 참조하십시오.
- **브라우저 기반 로그인:** 내장된 웹 브라우저를 통해 사용자가 자격 증명을 입력하고 인증을 완료합니다. 이 옵션은 일반적인 Tableau 인증 방법과 유사할 수 있습니다.
- **사용자 이름 및 비밀번호 로그인:** 사용자가 내장된 브라우저 창 대신 Content Migration Tool을 통해 인증합니다. 이 옵션은 Tableau REST API를 사용하여 자격 증명을 서버에 전달합니다. 버전 2020.3 이전에 만들어진 마이그레이션 계획에 대한 인증, 브라우저에 기반한 로그인 사용을 방해하는 문제를 해결할 때 사용자 이름 및 비밀번호 로그인을 사용할 수 있습니다.

### 저장된 연결 추가 또는 편집

Add or edit saved connections 링크는 Content Migration Tool 하단과 원본 및 대상 사이트에 로그인할 때 표시됩니다. 이 링크를 클릭하면 Manage Tableau Connections 창이 열립니다.

![개인용 액세스 토큰, 브라우저 기반 로그인, 사용자 이름 및 비밀번호 로그인에 대한 옵션이 있는 Tableau 연결 관리 창입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/cmt-plan-connections.png)

저장된 연결을 추가하려면 아래 단계를 따르십시오.

1. Tableau 연결 관리 창에서 새 연결을 클릭하거나, 기존 연결을 선택하여 변경합니다.
2. 연결 이름(서버를 설명하는 이름)과 서버 URL을 입력합니다.
    
    서버 URL에 대한 접두사를 포함하지 않으면 Content Migration Tool가 `http://`를 사용합니다.
3. 연결에 사용할 로그인 방법을 선택합니다.
    
    개인용 액세스 토큰을 사용하는 경우 [개인용 액세스 토큰을 사용하여 저장된 연결 추가](#add-saved-connections-with-personal-access-tokens)를 참조하십시오.
4. 저장을 클릭합니다.

저장된 연결을 만들면 다음번에 원본 및 대상 사이트에 로그인할 때 연결 선택 창에 나열됩니다.

### 개인용 액세스 토큰을 사용하여 저장된 연결 추가

개인용 액세스 토큰으로 저장된 연결을 추가하려면 다른 로그인 방법보다 더 많은 정보가 필요합니다. 시작하려면 원본 및 대상 사이트에 새 개인용 액세스 토큰을 만들어야 합니다. 응용 프로그램 간에 개인용 액세스 토큰을 공유해서는 안 됩니다. 자세한 내용은 [개인용 액세스 토큰](https://help.tableau.com/current/server-linux/ko-kr/security_personal_access_tokens.htm)을 참조하십시오.

개인용 액세스 토큰 만들기

1. 웹 브라우저에서 Tableau 사이트에 로그인합니다.
2. 페이지 맨 위에서 프로필 이미지나 이니셜을 클릭한 다음 내 계정 설정을 선택합니다.
3. 개인용 액세스 토큰에서 토큰 이름 필드에 쉽게 알 수 있는 토큰의 이름을 입력한 다음 새 토큰 만들기를 클릭합니다.
4. 결과 창에서 클립보드로 복사를 클릭한 다음 창을 닫습니다.
5. 토큰 암호를 파일에 붙여 넣습니다. 파일을 안전한 위치에 저장합니다.

개인용 액세스 토큰 추가

1. Content Migration Tool에서 저장된 연결 추가 또는 편집을 클릭합니다.
2. Tableau 연결 관리 창에서 연결 이름 및 서버 URL을 입력합니다.
    
    Tableau Cloud에 연결하는 경우 사이트의 전체 포드 URL을 입력해야 합니다. 예를 들어 `https://10ay.online.tableau.com`입니다. Tableau Cloud에 로그인한 후 사이트 URL의 첫 번째 부분에 사용자 포드가 표시됩니다.
3. 이전 섹션에서 개인 액세스 토큰을 만들 때 얻은 개인용 액세스 토큰 이름과 개인용 액세스 토큰 암호를 입력합니다.
4. 사이트 이름 필드에 URL에 나타나는 사이트 이름을 공백 없이 입력합니다. 이는 사이트 식별 이름과 다릅니다. 예를 들어, 브라우저 URL의 "Site A"는 "sitea"입니다.
5. 저장을 클릭합니다.

## 3단계: 다음 단계로 계속

원본 및 대상 사이트 모두에 성공적으로 로그인한 후 Next을 클릭하여 계획 수립 단계의 [마이그레이션 계획: 원본 프로젝트](https://help.tableau.com/current/server-linux/ko-kr/cmt-plan_source_projects.htm) 섹션을 계속 진행합니다.

## 이 작업을 수행할 수 있는 사용자

Explorer 이상의 역할이 있는 Tableau 사이트 사용자. 콘텐츠를 마이그레이션하려면 통합 문서 및 원본 사이트에 대한 **보기** 및 **복사본 다운로드/저장** 기능과 대상 사이트의 대상 프로젝트에 대한 **보기** 및 **게시** 기능이 있어야 합니다. 자세한 내용은 [사용 권한](https://help.tableau.com/current/server-linux/ko-kr/permissions.htm)을 참조하십시오.