---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ed3b77cf818a53a9c37ba960a4f1e1d95e4fcbd796e6a4d39d61855792ddc440
title: 잘못된 사용자(SharePoint 또는 C#)
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/trusted_auth_trouble_invaliduser.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/trusted_auth_trouble_invaliduser.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0466de2746b5745aa144a89419b909ae783f497574b694a989907b377ad3019f
description: Resolve the Invalid User error in SharePoint or C# trusted authentication.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 잘못된 사용자(SharePoint 또는 C#)

신뢰할 수 있는 인증으로 Tableau Server를 구성한 경우 이 오류가 발생할 수 있습니다.

SharePoint .dll에 대한 예제 코드가 다음 GET 요청을 참조합니다.

SPContext.Current.Web.CurrentUser.Name

위 요청은 현재 Windows Active Directory 사용자의 표시 이름을 반환합니다. 로그인 ID를 사용할 경우 코드를 다음으로 변경해야 합니다.

SPContext.Current.Web.CurrentUser.LoginName

변경 작업을 수행한 후 SharePoint .dll을 다시 컴파일합니다.