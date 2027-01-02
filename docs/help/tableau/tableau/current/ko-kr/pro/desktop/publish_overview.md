---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fa7986ff3a575c68bff141ff504138121522dfbbc1c0168357df90542fe621b5
title: 데이터 원본 및 통합 문서 게시
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/publish_overview.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/publish_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2aab1ee4c8e6233e23d69a95307335bd56bedf09b92252e45b3a681d69c72d0a
description: Overview of publishing data sources and workbooks to share your work.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 데이터 원본 및 통합 문서 게시

사용 중인 데이터에 새로운 질문을 표시하는 뷰를 만들고, 이러한 분석을 데이터를 사용하는 다른 사용자와 공유하려고 합니다. 또는 팀의 데이터 스튜어드로서 데이터 모델을 작성하여 분석가의 사용 승인을 받고, 조직의 보안, 규정 준수, 성능 등에 대한 요구 사항을 충족해야 한다고 가정하겠습니다.

작업을 Tableau Server 또는 Tableau Cloud에 게시하면 팀의 다른 멤버들과 작업을 공유할 수 있습니다. 게시된 후에는 웹 브라우저 또는 Tableau Mobile 앱을 통해 액세스할 수 있습니다. 또한, 데이터 원본을 게시하면 데이터 관리를 중앙 집중화할 수 있습니다.

### 기타 리소스

게시하는 방법에 대한 단계적 설명은 다음 항목을 참조하십시오.

- [데이터 원본 게시](https://help.tableau.com/current/pro/desktop/ko-kr/publish_datasources.htm)
- [통합 문서 게시를 위한 전체 단계](https://help.tableau.com/current/pro/desktop/ko-kr/publish_workbooks_howto.htm)
- [Tableau 사이트에 통합 문서 업로드](https://help.tableau.com/current/pro/desktop/ko-kr/upload.htm)

**참고:** Tableau Cloud 또는 Server가 없는 경우 무료 클라우드 서비스인 Tableau Public에서 분석을 공유할 수 있습니다. 이름에서 알 수 있는 것처럼, Tableau Public에 게시된 뷰는 공개적으로 액세스할 수 있습니다. 자세한 내용은 [Tableau Public으로 통합 문서 저장](https://help.tableau.com/current/public/desktop/ko-kr/publish_workbooks_tableaupublic.htm)을 참조하십시오.

## 게시하는 이유

조직에서 데이터 분석의 사용자층을 확대하고 싶은 경우 데이터 원본과 통합 문서를 게시할 수 있습니다. 게시를 통해 다음을 수행할 수 있습니다.

- 다른 사용자와의 협업 및 공유
    
    조직의 사용자가 Tableau Desktop을 사용하지 않는 경우에도 게시된 뷰를 보고, 상호 작용하고, 다운로드, 구독, 공유, 편집 및 저장할 수 있도록 허용할 수 있습니다. 뷰를 블로그 게시물이나 웹 사이트에 포함할 수 있습니다.
- 데이터 및 데이터베이스 드라이버 관리 중앙 집중화
    
    모든 사용자를 위한 데이터 모델을 만들고 게시할 수 있습니다. 중앙 집중식 데이터 관리를 통해 Tableau 데이터의 단일 출처를 만들 수 있습니다. 게시된 데이터에 연결된 모든 통합 문서에는 업데이트된 데이터가 반영됩니다.
    
    또한 데이터를 서버에 게시하고 연결하면 Tableau Desktop에서 데이터에 연결하는 사용자가 데이터베이스 드라이버를 자체 컴퓨터에 설치하고 유지하지 않아도 됩니다.
- 모바일 지원
    
    웹 브라우저 또는 Tableau 모바일 iOS 앱을 통해 다른 컴퓨터나 위치에서 데이터 액세스. 사외의 사설망에서 조직의 Tableau Server에 로그인합니다.

## 게시할 수 있는 항목

게시할 수 있는 콘텐츠 유형에는 다음이 포함됩니다.

- **데이터 원본:** 다른 사용자가 새 통합 문서 작성에 사용할 수 있도록 데이터 원본을 게시할 수 있습니다. 데이터 원본은 일정에 따라 새로 고칠 수 있는 추출이나 데이터베이스에 대한 직접(또는 라이브) 연결을 포함할 수 있습니다.
    
    자세한 내용은 [게시된 데이터 원본을 위한 최상의 방법](https://help.tableau.com/current/pro/desktop/ko-kr/publish_datasources_about.htm)을 참조하십시오.
- **통합 문서:** 통합 문서에는 사용자의 뷰, 대시보드 및 스토리와 데이터 연결이 포함됩니다. 배경 이미지 및 사용자 지정 지오코딩 같은 로컬 리소스도 서버 또는 다른 Tableau 사용자가 액세스할 수 없는 위치에 있는 경우 통합 문서에 포함될 수 있습니다.

## 게시할 수 있는 사용자

Tableau Server 또는 Tableau Cloud에 게시하려면 서버 또는 사이트 관리자가 사용자에게 다음과 같은 기능을 허용해야 합니다.

- 작업을 게시하는 사이트에 대한 Creator(이전의 게시자)의 _사이트 역할_
- 게시할 프로젝트에 대해 허용됨으로 설정된 보기 및 저장 기능

Tableau Desktop을 사용하지만 서버에 게시할 수 있는지 여부가 정확하지 않거나 게시에 문제가 있는 경우 Tableau 관리자에게 문의하십시오. 관리자인 경우 사이트 역할 및 사용 권한에 대한 자세한 내용은 Tableau Server 도움말(또는 [Tableau Cloud 버전](https://help.tableau.com/current/server/ko-kr/permissions.htm))에서 [콘텐츠 액세스 및 소유권](https://help.tableau.com/current/online/ko-kr/permissions.htm)을 참조하십시오.

## 이 섹션의 다른 문서