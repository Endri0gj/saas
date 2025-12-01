import { Button } from "@/components/ui/button";
import { PricingTable, Protect } from "@clerk/nextjs";

function ActuallFeatures(){
    return (
        <div>
            <h2 className="text-2xl font-bold mb-4">Payment Gateway Features</h2>
            <ul className="list-disc list-inside">
                <li>Accept multiple payment methods</li>
                <li>Secure transactions with encryption</li>
                <li>Real-time payment tracking</li>
                <li>Customizable payment pages</li>
                <li>Integration with popular e-commerce platforms</li>
            </ul>
        </div>
    );
}

export default function PaymentGatewayPage() {
  return (
    <div className="p-8">
      <Protect
      condition={(has)=>{
        return !has({plan:"free_user"})
      }

      }
      
      fallback={<UpgradeCard />}>
        <ActuallFeatures/>
      </Protect>
    </div>

    
  );
}

function UpgradeCard(){
    return (
        <div className="p-4">
            <h2 className="text-lg font-semibold mb-2">Upgrade Your Plan</h2>
            <p className="mb-4">Get access to premium features by upgrading your plan.</p>
           <PricingTable></PricingTable>
        </div>
    );

}