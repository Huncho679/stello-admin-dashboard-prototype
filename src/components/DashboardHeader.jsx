import { Button } from "./ui/button";
import { Input } from "./ui/input";

export default function DashboardHeader({
  onRefresh,
}) {
  return (
    <header className="border-b border-gray-200 bg-white shadow-sm">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">AI Calling Dashboard</h1>
            <p className="text-sm text-gray-600 mt-1">
              Monitor AI agent performance across all 4 layers
            </p>
          </div>
          <div className="flex gap-3 items-center">
            <Button onClick={onRefresh} variant="outline">
              🔄 Refresh
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
