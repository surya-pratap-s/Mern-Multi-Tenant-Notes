import mongoose from "mongoose";

const ObjectID = mongoose.Schema.Types.ObjectId;

const InvitationSchema = new mongoose.Schema({
    tenantId: { type: ObjectID, ref: "Tenant", required: true },
    inviter: { type: ObjectID, ref: "User", required: true },
    email: { type: String, required: true, lowercase: true },
    role: { type: String, enum: ["admin", "member"], default: "member" },
    referralCode: { type: String},
    isUsed: { type: Boolean, default: false },
    expiresAt: { type: Date, default: () => Date.now() + 1000 * 60 * 60 * 24 },
}, { timestamps: true });


InvitationSchema.pre("save", function (next) {
    if (!this.referralCode) {
        const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
        let code = "";
        for (let i = 0; i < 16; i++) {
            code += chars.charAt(Math.floor(Math.random() * chars.length));
        }

        // Format into 4 groups of 4 (e.g., XXXX XXXX XXXX XXXX)
        this.referralCode = code.match(/.{1,4}/g).join(" ");
    }
    next();
});


export default mongoose.model("Invitation", InvitationSchema);
