import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Button } from "./ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./ui/tabs";
import DashboardHeader from "./DashboardHeader";
import SummaryMetrics from "./SummaryMetrics";
import Layer4BusinessOutcomes from "./layers/Layer4BusinessOutcomes";
import Layer3UserReaction from "./layers/Layer3UserReaction";
import Layer2AgentExecution from "./layers/Layer2AgentExecution";
import Layer1Infrastructure from "./layers/Layer1Infrastructure";
import CallsList from "./CallsList";
import CallDetailView from "./CallDetailView";

export default function Dashboard({
  data,
  selectedCallId,
  onSelectCall,
  onRefresh,
}) {
  const [activeTab, setActiveTab] = useState("overview");
  const [searchQuery, setSearchQuery] = useState("");

  if (!data) {
    return <div>No data available</div>;
  }

  const selectedCall = selectedCallId
    ? data.calls.find((c) => c.id === selectedCallId)
    : null;

  // Filter calls based on search query
  const filteredCalls = searchQuery
    ? data.calls.filter((call) => {
        const query = searchQuery.toLowerCase();
        return (
          call.leadName.toLowerCase().includes(query) ||
          call.phoneNumber.includes(query) ||
          call.id.includes(query)
        );
      })
    : data.calls;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <DashboardHeader
        onRefresh={onRefresh}
      />

      {/* Main Content */}
      <div className="container mx-auto p-6">
        {selectedCall ? (
          <CallDetailView
            call={selectedCall}
            onBack={() => onSelectCall(null)}
          />
        ) : (
          <div className="space-y-6">
            {/* Summary Metrics */}
            <SummaryMetrics summary={data.summary} />

            {/* Layer Tabs */}
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full max-w-md grid-cols-5">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="layer4">Outcomes</TabsTrigger>
                <TabsTrigger value="layer3">Sentiment</TabsTrigger>
                <TabsTrigger value="layer2">Tools</TabsTrigger>
                <TabsTrigger value="layer1">Infra</TabsTrigger>
              </TabsList>

              {/* Overview Tab */}
              <TabsContent value="overview" className="space-y-6">
                <Layer4BusinessOutcomes data={data} />
                <CallsList
                  calls={filteredCalls}
                  onSelectCall={onSelectCall}
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                  searchResultCount={filteredCalls.length}
                  totalCalls={data.calls.length}
                />
              </TabsContent>

              {/* Layer 4: Business Outcomes */}
              <TabsContent value="layer4">
                <Layer4BusinessOutcomes data={data} detailed={true} />
              </TabsContent>

              {/* Layer 3: User Reaction */}
              <TabsContent value="layer3">
                <Layer3UserReaction data={data} />
              </TabsContent>

              {/* Layer 2: Agent Execution */}
              <TabsContent value="layer2">
                <Layer2AgentExecution data={data} />
              </TabsContent>

              {/* Layer 1: Infrastructure */}
              <TabsContent value="layer1">
                <Layer1Infrastructure data={data} />
              </TabsContent>
            </Tabs>
          </div>
        )}
      </div>
    </div>
  );
}
