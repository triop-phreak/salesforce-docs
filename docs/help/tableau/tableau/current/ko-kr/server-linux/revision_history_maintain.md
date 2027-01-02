---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a45f91e2fd4623f6cf3177b234e5ceea2a55bcb46877a862dbfa63b62768e1e4
title: 사용자가 수정 버전 기록을 저장할 수 있도록 허용
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/revision_history_maintain.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/revision_history_maintain.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 63ce0c1d606514b7fd2cc2aabe7f7795407f0923d76711a5a59ea68b74089d0b
description: Allow users to save revision history and configure the number of revisions.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 사용자가 수정 버전 기록을 저장할 수 있도록 허용

수정 버전 기록을 사용하면 사용자가 통합 문서 및 데이터 원본(콘텐츠 리소스)의 변경 사항을 시간별로 확인할 수 있습니다. 사용자가 콘텐츠 리소스를 저장(게시)할 때마다 Tableau Server에서 새 버전이 만들어지고 이 새 버전이 현재 버전이 됩니다. 이전 버전은 수정 버전 기록 목록에서 가장 최신 수정 버전이 됩니다. 수정 버전 기록을 사용하면 이전 버전을 사용할 수 있게 되므로 사용자가 안심하고 콘텐츠를 실험해 볼 수 있습니다.

## 참고

- 이 정보는 Tableau Server에 적용되며 게시자가 수정 버전으로 작업할 수 있도록 허용하려는 서버 관리자를 위한 것입니다.
- Tableau Cloud에서는 모든 사이트에서 통합 문서 및 데이터 원본 변경 내역이 사용되도록 설정됩니다. 사용자는 최대 10개의 수정 버전을 저장할 수 있습니다.
- 콘텐츠 수정 버전 자체로 작업하는 것에 대한 자세한 내용은 Tableau 도움말의 사용자/분석가 섹션에서 [콘텐츠 수정 버전 작업](https://help.tableau.com/current/pro/desktop/ko-kr/qs_revision_history.htm "새 브라우저 탭에서 연결된 항목이 열립니다.")을 참조하십시오.

## 수정 버전 기록으로 작업하려는 사용자에게 필요한 사용 권한

수정 버전 기록에 액세스하려는 사용자에게는 콘텐츠 유형에 따라 Creator 또는 Explorer(게시 가능) 사이트 역할에 더해 다음 사용 권한이 필요합니다.

- 프로젝트: 보기 및 저장
- 프로젝트의 통합 문서: 보기, 저장 및 통합 문서 다운로드/다른 이름으로 저장
- 프로젝트의 흐름: 보기, 저장 및 흐름 다운로드/다른 이름으로 저장
- 프로젝트의 데이터 원본: 보기, 저장 및 데이터 원본 다운로드

프로젝트에 있는 가상 연결의 경우 Creator 사이트 역할과 보기 및 덮어쓰기 권한이 있어야 합니다. (가상 연결을 사용하려면 Data Management가 필요합니다. 자세한 내용은 [Data Management 정보](https://help.tableau.com/current/server-linux/ko-kr/dm_overview.htm)를 참조하십시오.)

## 수정 버전 기록 사용 및 허용되는 수정 버전의 수 설정

수정 버전 기록은 사이트 수준에서 설정되고 기본적으로 사용하도록 설정되며 각 콘텐츠 리소스에 대한 수정 버전 수는 25개로 제한됩니다.

1. 사이트에 서버 관리자로 로그인하고 설정을 클릭합니다.
2. 수정 버전 기록 아래에서 수정 버전 기록 저장을 선택하고 각 콘텐츠 리소스에 대해 허용할 수정 버전의 최대 수를 입력합니다.
3. 저장을 클릭합니다.

수정 버전의 수를 줄이면 가장 최근의 수정 버전이 저장됩니다. 예를 들어 제한을 15로 설정한 경우 통합 문서 또는 데이터 원본의 최신 버전 15개가 저장됩니다.

**참고**: 이 제한을 변경해도 서버에서 백그라운드 정리 프로세스가 실행될 때까지 콘텐츠 리소스의 수정 버전 기록 목록에 변경 내용이 반영되지 않습니다.

## 모든 수정 버전 지우기

서버 관리자는 사이트에서 게시된 통합 문서 및 데이터 원본의 모든 이전 수정 버전을 삭제할 수 있습니다. 게시된 각 통합 문서 및 데이터 원본의 최신 버전이 항상 유지됩니다.

1. 사이트에 서버 관리자로 로그인하고 설정을 클릭합니다.
2. 수정 버전 기록 아래에서 수정 버전 기록 지우기를 클릭합니다.
3. 저장을 클릭합니다.

## 통합 문서 미리 보기 및 복원에 대한 보안

사용자가 통합 문서 수정 버전에 대해 복원 또는 미리 보기를 선택하면 사용자의 브라우저와 서버 간에서 사용자 암호가 교환됩니다. Tableau Server에서는 공개/개인 키 암호화를 사용하여 이러한 암호를 암호화합니다. Tableau Server에서 이러한 공개 키를 제공하려면 서버가 SSL(HTTPS)을 사용하도록 구성되어야 합니다. 자세한 내용은 [SSL(Secure Sockets Layer)](https://help.tableau.com/current/server-linux/ko-kr/ssl.htm)을 참조하십시오.

## 참고 항목

Tableau 도움말의 사용자/분석가 섹션에 포함된 [가능한 수정 버전 기록 문제](https://help.tableau.com/current/pro/desktop/ko-kr/qs_revision_history.htm#more-notes)