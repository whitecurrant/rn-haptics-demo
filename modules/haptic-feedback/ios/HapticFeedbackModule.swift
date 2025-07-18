import ExpoModulesCore

public class HapticFeedbackModule: Module {
    public func definition() -> ModuleDefinition {
        Name("HapticFeedbackModule")
        
        AsyncFunction("lightImpact") { () -> Void in
            await MainActor.run {
                let impactFeedbackGenerator = UIImpactFeedbackGenerator(style: .light)
                impactFeedbackGenerator.prepare()
                impactFeedbackGenerator.impactOccurred()
            }
        }
        
        AsyncFunction("mediumImpact") { () -> Void in
            await MainActor.run {
                let impactFeedbackGenerator = UIImpactFeedbackGenerator(style: .medium)
                impactFeedbackGenerator.prepare()
                impactFeedbackGenerator.impactOccurred()
                
            }
        }
        
        AsyncFunction("heavyImpact") { () -> Void in
            await MainActor.run {
                let impactFeedbackGenerator = UIImpactFeedbackGenerator(style: .heavy)
                impactFeedbackGenerator.prepare()
                impactFeedbackGenerator.impactOccurred()
                
            }
        }
        
        AsyncFunction("rigidImpact") { () -> Void in
            await MainActor.run {
                let impactFeedbackGenerator = UIImpactFeedbackGenerator(style: .rigid)
                impactFeedbackGenerator.prepare()
                impactFeedbackGenerator.impactOccurred()
                
            }
        }
        
        AsyncFunction("softImpact") { () -> Void in
            await MainActor.run {
                let impactFeedbackGenerator = UIImpactFeedbackGenerator(style: .soft)
                impactFeedbackGenerator.prepare()
                impactFeedbackGenerator.impactOccurred()
                
            }
        }
        
        
        AsyncFunction("customImpact") { (intensity: Double) -> Void in
            await MainActor.run {
                let impactFeedbackGenerator = UIImpactFeedbackGenerator(style: .light)
                impactFeedbackGenerator.prepare()
                impactFeedbackGenerator.impactOccurred(intensity:intensity)
                
            }
        }
        
    }
}
