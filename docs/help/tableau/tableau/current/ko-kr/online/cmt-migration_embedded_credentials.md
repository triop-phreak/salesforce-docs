---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 16fe18afce26da07573a458618940101ef69347447f3e51638d30e3d0c19f651
title: 통합 문서 및 데이터 원본과 내장된 자격 증명 마이그레이션
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/cmt-migration_embedded_credentials.md
canonical_url: https://help.tableau.com/current/online/ko-kr/cmt-migration_embedded_credentials.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3f4697f01ba876df00ba68a247aee9ce9582cf756ba281dfc763cc385173aabe
description: Migrate workbooks and data sources with embedded credentials from Tableau Server to Tableau Cloud.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 통합 문서 및 데이터 원본과 내장된 자격 증명 마이그레이션

버전 2023.1부터 권한이 있는 사용자는 통합 문서 및 게시된 데이터 원본과 내장된 자격 증명을 Tableau Server에서 Tableau Cloud으로 마이그레이션할 수 있습니다. Content Migration Tool을 사용하여 마이그레이션하기 전에 추가 구성이 필요합니다.

**참고:** Content Migration Tool은 OAuth 연결에서 내장된 자격 증명 마이그레이션을 지원하지 않습니다. 자세한 내용은 [마이그레이션 제한](https://help.tableau.com/current/online/ko-kr/cmt-migration_limitations.htm)을 참조하십시오.

## 개요

Tableau Server를 원본 사이트로 사용하고 Tableau Cloud을 대상 사이트로 사용하여 연결하는 경우 Content Migration Tool(CMT)을 사용하여 내장된 자격 증명을 마이그레이션할 수 있습니다. 두 사이트 모두에 [Advanced Management](https://help.tableau.com/current/online/ko-kr/itm_intro.htm) 라이선스가 있어야 합니다.

이제 요구 사항을 살펴봤으니 마이그레이션의 작동 방식에 대해 알아보도록 하겠습니다. Tableau Cloud 사이트 관리자 및 TSM 관리자(경우에 따라 동일인임)와 긴밀하게 협력하여 기능을 허용하고 사이트 사용자에게 권한을 부여해야 합니다. 기능이 활성화되면 권한이 있는 사이트 사용자가 마이그레이션 계획을 작성하고 _Migrate Embedded Credentials for Workbooks(통합 문서의 내장된 자격 증명 마이그레이션)_ 및 _Migrate Embedded Credentials for Data Sources(데이터 원본의 내장된 자격 증명 마이그레이션)_이라는 게시 옵션을 선택합니다.

마이그레이션 작성을 실행하면 모든 필수 콘텐츠 자격 증명이 암호화된 콘텐츠 매니페스트로 Tableau Server에서 Tableau Cloud으로 전송됩니다. CMT에서 콘텐츠를 게시하면 대상 Tableau Cloud 사이트가 매니페스트의 일치하는 자격 증명을 콘텐츠(통합 문서 또는 게시된 데이터 원본)에 안전하게 내장합니다. 마이그레이션 중에 문제가 발생하면 CMT의 Errors and Warnings(오류 및 경고) 탭에 나타납니다. 자세한 내용은 [마이그레이션 계획 개요](https://help.tableau.com/current/online/ko-kr/cmt-depl_plan_overview.htm)를 참조하십시오.

## 내장된 자격 증명 마이그레이션 허용

다음 단계를 사용하여 Tableau Server에서 Tableau Cloud으로 내장된 자격 증명을 마이그레이션할 수 있도록 허용하십시오.

### Tableau Cloud

1. 브라우저 창을 열고 사이트 관리자로 Tableau Cloud에 로그인합니다.
2. 설정 > 일반을 선택하고 콘텐츠 마이그레이션 관리까지 아래로 스크롤합니다.
    
    ![새 키를 생성하는 옵션이 있는 콘텐츠 마이그레이션 암호화 키 관리 인터페이스입니다.](/tableau/current/ko-kr/online/ko-kr/Img/cmt-plan-manage-content-migration.png)
3. 새 키 만들기를 클릭하여 암호화 키 쌍을 생성합니다.
    
    **참고:** 공개 키는 한 번만 표시됩니다. 구성을 완료하기 전에 키를 잃어버리면 새 키를 생성해야 합니다.
4. 결과 창에서 클립보드로 복사를 클릭한 다음 창을 닫습니다.
5. 공개 키를 파일에 붙여 넣고 안전한 위치에 저장합니다. TSM 관리자는 공개 키를 사용하여 마이그레이션을 허용하게 됩니다. 설정 페이지에서 공개 키 만료 날짜를 볼 수 있습니다.

### TSM 명령줄 인터페이스

1. 운영 체제에 따라 다음 중 하나를 수행합니다.
    
    - Windows의 Tableau Server: 클러스터의 노드에서 관리자 그룹의 멤버인 계정을 사용하여 Windows 명령 프롬프트를 엽니다.
    - Linux의 Tableau Server: 클러스터의 노드에서 `tsmadmin` 그룹의 멤버인 계정을 사용하여 명령 프롬프트를 엽니다.
2. `tsm security authorize-credential-migration`을 사용하여 Tableau Cloud 사이트로의 내장된 자격 증명 마이그레이션을 허용합니다. 자세한 내용은 Tableau Server 도움말에서 [tsm security](https://help.tableau.com/current/server-linux/ko-kr/cli_security_tsm.htm)를 참조하십시오.
    
    `tsm security authorize-credential-migration --source-site-url-namespace <Tableau Server site ID> --destination-site-url-namespace <Tableau Cloud site ID> --destination-server-url <Tableau Cloud site url> --authorized-migration-runner <username> --destination-public-encryption-key <public key>`
    
    **참고:** 원격 노드에서 TSM 명령을 실행하는 경우 `tsm security authorize-credential-migration`을 실행하기 전에 `tsm login`을 사용하여 Tableau Server 관리 컨트롤러 서비스의 세션을 인증합니다.
3. (선택 사항) 부여된 권한을 취소하려면 `tsm security cancel-credential-migrations`를 사용합니다. 기본적으로 마이그레이션 권한 부여는 7일 후 또는 `--expiration-time-in-days` 옵션에 지정된 기간 후에 만료됩니다.

### Content Migration Tool

1. Content Migration Tool을 열고 Create New Plan(새 계획 만들기) 또는 Browse for a Plan(계획 찾아보기)을 선택합니다.
2. Sites(사이트) 페이지에서 Tableau에 로그인을 클릭하고 Tableau Server를 원본으로, Tableau Cloud을 대상으로 사용하여 연결합니다. 내장된 자격 증명 마이그레이션은 Tableau Server에서 Tableau Cloud으로 마이그레이션할 때만 사용할 수 있습니다.
3. 마이그레이션 계획을 작성하고 다음 게시 옵션을 선택합니다.
    
    - Workbook Publish Options(통합 문서 게시 옵션) 페이지에서 Migrate Embedded Credentials for Workbooks(통합 문서의 내장된 자격 증명 마이그레이션)를 선택합니다. 자세한 내용은 [마이그레이션 계획: 통합 문서](https://help.tableau.com/current/online/ko-kr/cmt-plan_workbooks.htm)를 참조하십시오.
    - Data Source Publish Options(데이터 원본 게시 옵션) 페이지에서 Migrate Embedded Credentials for Data Sources(데이터 원본의 내장된 자격 증명 마이그레이션)를 선택합니다. 자세한 내용은 [마이그레이션 계획: 게시된 데이터 원본](https://help.tableau.com/current/online/ko-kr/cmt-plan_datasources.htm)을 참조하십시오.
4. 준비가 되면 Verify & Run(확인 및 실행)을 클릭하여 마이그레이션을 시작합니다.

선택한 통합 문서와 게시된 데이터 원본이 Tableau Cloud 사이트로 마이그레이션되고 인증 메시지가 표시되지 않습니다. 내장된 자격 증명을 마이그레이션하는 동안 문제가 발생하면 [문제 해결](#troubleshooting)을 참조하십시오.

## 문제 해결

이 섹션에는 몇 가지 일반적인 마이그레이션 문제와 문제 해결을 위한 제안 사항이 포함되어 있습니다.

### 내장된 자격 증명의 마이그레이션에 대한 옵션이 표시되지 않음

내장된 자격 증명은 Tableau Server에서 Tableau Cloud 사이트로만 마이그레이션할 수 있습니다. Tableau Server와 Content Migration Tool에서 버전 2023.1 이상을 실행해야 합니다. 자세한 내용은 [Tableau Content Migration Tool 설치](https://help.tableau.com/current/online/ko-kr/cmt-install.htm)를 참조하십시오.

### 내장된 자격 증명 마이그레이션이 실패함

CMT의 [Errors and Warnings(오류 및 경고)](https://help.tableau.com/current/online/ko-kr/cmt-depl_plan_overview.htm) 탭에 내장된 자격 증명의 마이그레이션이 실패했음을 나타내는 오류가 표시될 수 있습니다. 이 오류는 마이그레이션 권한 부여에 사용된 공개 키가 만료된 경우 발생할 수 있습니다.

Tableau Cloud 사이트 관리자로 Settings(설정) 페이지로 이동하고 공개 키가 유효한지 확인하십시오. 공개 키가 만료된 경우 마이그레이션 권한 부여를 위한 새 암호화 쌍을 만들어야 합니다. 자세한 내용은 [내장된 자격 증명 마이그레이션 허용](#allow-migration)을 참조하십시오.

## 이 작업을 수행할 수 있는 사용자

- Tableau Cloud 사이트 관리자와 TSM 관리자가 내장된 자격 증명의 마이그레이션을 허용해야 합니다.
- 권한이 있는 사이트 사용자의 역할은 Explorer 이상이어야 합니다. 또한 통합 문서 및 원본 사이트에 대한 보기 및 복사본 다운로드/저장 기능과 대상 사이트의 대상 프로젝트에 대한 보기 및 게시 기능이 있어야 합니다.

자세한 내용은 [사용 권한](https://help.tableau.com/current/online/ko-kr/permissions.htm)을 참조하십시오.