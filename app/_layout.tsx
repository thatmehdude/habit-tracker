import { Stack, useRootNavigationState, useRouter } from "expo-router";
import { useEffect } from "react";

function RouteGuard({children}: {children: React.ReactNode}) {
  const router = useRouter();
  const isAuth = false;
  const rootNavigation = useRootNavigationState();

  useEffect(() => {
    if (!rootNavigation?.key) return;
    if (!isAuth) {
      setTimeout(() => router.replace("/auth"), 2000);
    }
  }, [rootNavigation, isAuth]);

  return <>{children}</>
}

export default function RootLayout() {
  return (
    <RouteGuard>
      <Stack>
        <Stack.Screen name="(tabs)" options={{headerShown: false}}/>
      </Stack>
    </RouteGuard>
  );
}
