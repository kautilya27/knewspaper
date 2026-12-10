// My account (my-account.html): log in, the writer's article credits and plan,
// and every article they've submitted with its status. Articles are written on
// Write for us (write-for-us.html).
import { initAccount } from "/assets/account-core.js";

initAccount({ page: "/my-account.html", plansHref: "/write-for-us.html#plans", defaultPlan: () => "m5" });
